"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { pushEscapeLayer } from "../../overlays/dismiss";
import { getTabbables } from "../../overlays/focus";
import { lockScroll } from "../../overlays/scroll-lock";
import { type NavigationRailProps } from "./navigation-rail.types";

/*
 * The `NavigationRail` behavior: expansion state, the responsive `modal`
 * switch, the auto expanded width, and the modal life cycle (top layer, scroll
 * lock, Escape, focus). Its own internal `tsdown` entry (`navigation-rail-
 * logic`) so every client module of the rail is a single-module chunk. It must
 * import nothing from `config.ts` / the variants files.
 */

type WindowClass = "compact" | "medium" | "expanded" | "large" | "extraLarge";

/** MD3 window-class lower bounds (px), ascending. */
const BREAKPOINTS: [WindowClass, number][] = [
  ["compact", 0],
  ["medium", 600],
  ["expanded", 840],
  ["large", 1200],
  ["extraLarge", 1600],
];

/** Expanded width bounds (MD3 / Compose `NavigationRailExpandedTokens`), rem. */
const EXPANDED_MIN_REM = 13.75; // 220dp
const EXPANDED_MAX_REM = 22.5; // 360dp
/** Where an expanded item's indicator starts (Compose `WNRItemHorizontalPadding`). */
const EXPANDED_ITEM_START_REM = 1.25; // 20dp
/** Longest wait for the close animation before tidying up anyway (ms). */
const SETTLE_TIMEOUT = 700;

const FRAME = "[data-slot=nav-item-frame]";
const ITEM = "[data-nav-item]";

type ModalProp = NavigationRailProps["modal"];

/** Resolve a (possibly per-window-class) boolean at a viewport width. */
const resolveModal = (modal: ModalProp, width: number): boolean => {
  if (typeof modal !== "object" || modal === null) return Boolean(modal);
  let value = false;
  for (const [windowClass, min] of BREAKPOINTS) {
    const candidate = modal[windowClass];
    if (width >= min && candidate !== undefined) value = candidate;
  }
  return value;
};

/** The `modal` prop resolved against the live viewport (compact value on the server). */
const useResolvedModal = (modal: ModalProp): boolean => {
  const [value, setValue] = useState(() => resolveModal(modal, 0));
  // A stable key, so an inline `{ compact: true }` object doesn't resubscribe
  // every render. (`"true"` / `"false"` parse back to booleans.)
  const key =
    typeof modal === "object" && modal !== null
      ? JSON.stringify(modal)
      : String(Boolean(modal));

  useEffect(() => {
    const source = JSON.parse(key) as ModalProp;
    const responsive = typeof source === "object" && source !== null;
    const update = () => setValue(resolveModal(source, window.innerWidth));
    update();
    if (!responsive) return;
    const queries = BREAKPOINTS.slice(1).map(([, min]) =>
      window.matchMedia(`(min-width: ${min}px)`),
    );
    for (const query of queries) query.addEventListener("change", update);
    return () => {
      for (const query of queries) query.removeEventListener("change", update);
    };
  }, [key]);

  return value;
};

/** Resolves once every running animation in `element`'s subtree has ended. */
const settle = (element: HTMLElement): Promise<void> =>
  new Promise((resolve) => {
    const timer = window.setTimeout(resolve, SETTLE_TIMEOUT);
    const animations =
      typeof element.getAnimations === "function"
        ? element.getAnimations({ subtree: true })
        : [];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(
      () => {
        window.clearTimeout(timer);
        resolve();
      },
    );
  });

const canPopover = (element: HTMLElement) =>
  typeof element.showPopover === "function";

const isPopoverOpen = (element: HTMLElement) => {
  try {
    return element.matches(":popover-open");
  } catch {
    return false;
  }
};

/** Pin the `<nav>` (in the top-layer layer) exactly where the rail sits. */
const pinNav = (layout: HTMLElement, nav: HTMLElement) => {
  const rect = layout.getBoundingClientRect();
  const rtl = getComputedStyle(layout).direction === "rtl";
  nav.style.top = `${rect.top}px`;
  nav.style.bottom = "auto";
  nav.style.height = `${rect.height}px`;
  if (rtl) {
    nav.style.right = `${document.documentElement.clientWidth - rect.right}px`;
    nav.style.left = "auto";
  } else {
    nav.style.left = `${rect.left}px`;
    nav.style.right = "auto";
  }
};

const unpinNav = (nav: HTMLElement) => {
  for (const property of ["top", "bottom", "height", "left", "right"]) {
    nav.style.removeProperty(property);
  }
};

/** Promote the layer to the top layer (manual popover: no light dismiss). */
const promote = (layer: HTMLElement) => {
  if (!canPopover(layer) || isPopoverOpen(layer)) return;
  layer.setAttribute("popover", "manual");
  try {
    layer.showPopover();
  } catch {
    layer.removeAttribute("popover");
  }
};

const demote = (layer: HTMLElement) => {
  if (isPopoverOpen(layer)) {
    try {
      layer.hidePopover();
    } catch {
      // Detached in between — nothing to hide.
    }
  }
  layer.removeAttribute("popover");
};

interface UseLogicOptions {
  id?: string;
  expanded?: boolean;
  defaultExpanded: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  modal: ModalProp;
  hideOnCollapse: boolean;
  collapseOnSelect: boolean;
  expandedWidth: NavigationRailProps["expandedWidth"];
}

export const useLogic = ({
  id,
  expanded,
  defaultExpanded,
  onExpandedChange,
  modal,
  hideOnCollapse,
  collapseOnSelect,
  expandedWidth,
}: UseLogicOptions) => {
  const generatedId = useId();
  const navId = id ?? `nav-rail-${generatedId}`;

  const [innerOpen, setInnerOpen] = useState(defaultExpanded);
  const controlled = expanded !== undefined;
  const open = controlled ? expanded : innerOpen;

  const changeRef = useRef(onExpandedChange);
  changeRef.current = onExpandedChange;
  const controlledRef = useRef(controlled);
  controlledRef.current = controlled;

  const setExpanded = useCallback((next: boolean) => {
    if (!controlledRef.current) setInnerOpen(next);
    changeRef.current?.(next);
  }, []);
  const openRef = useRef(open);
  openRef.current = open;
  const toggle = useCallback(
    () => setExpanded(!openRef.current),
    [setExpanded],
  );

  const modalActive = useResolvedModal(modal);
  const hideActive = modalActive && hideOnCollapse;

  const layoutRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // ── Auto expanded width: the widest item, within MD3's 220–360dp. ────────
  const autoWidth = expandedWidth === undefined || expandedWidth === "auto";
  useLayoutEffect(() => {
    const layout = layoutRef.current;
    const nav = navRef.current;
    if (!autoWidth || !layout || !nav) return;

    const measure = () => {
      const rem =
        Number.parseFloat(
          getComputedStyle(document.documentElement).fontSize,
        ) || 16;
      let widest = 0;
      for (const frame of nav.querySelectorAll<HTMLElement>(FRAME)) {
        // The frame's content at its natural width: padding + every in-flow
        // child (icon, label, trailing badge) with its leading margin. The
        // frame itself may be clipped or stretched, so it isn't measured.
        const style = getComputedStyle(frame);
        let width =
          Number.parseFloat(style.paddingInlineStart) +
          Number.parseFloat(style.paddingInlineEnd);
        for (const child of frame.children) {
          if (!(child instanceof HTMLElement)) continue;
          const childStyle = getComputedStyle(child);
          if (
            childStyle.position === "absolute" ||
            childStyle.display === "none"
          ) {
            continue;
          }
          width +=
            Number.parseFloat(childStyle.marginInlineStart) +
            Math.max(child.offsetWidth, child.scrollWidth);
        }
        if (width > widest) widest = width;
      }
      const target = Math.min(
        EXPANDED_MAX_REM * rem,
        Math.max(
          EXPANDED_MIN_REM * rem,
          EXPANDED_ITEM_START_REM * rem + widest,
        ),
      );
      layout.style.setProperty("--_nr-ew", `${Math.ceil(target)}px`);
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const resize = new ResizeObserver(() => measure());
    const observeLabels = () => {
      resize.disconnect();
      for (const label of nav.querySelectorAll<HTMLElement>(
        "[data-slot=nav-item-label]",
      )) {
        resize.observe(label);
      }
    };
    observeLabels();
    const mutation = new MutationObserver(() => {
      observeLabels();
      measure();
    });
    mutation.observe(nav, { childList: true, subtree: true });
    return () => {
      resize.disconnect();
      mutation.disconnect();
      layout.style.removeProperty("--_nr-ew");
    };
  }, [autoWidth]);

  // ── Modal life cycle. ────────────────────────────────────────────────────
  const generation = useRef(0);
  const collapseOnSelectRef = useRef(collapseOnSelect);
  collapseOnSelectRef.current = collapseOnSelect;

  useLayoutEffect(() => {
    const layout = layoutRef.current;
    const layer = layerRef.current;
    const nav = navRef.current;
    if (!modalActive || !open || !layout || !layer || !nav) return;

    const current = ++generation.current;
    const returnTo =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    // Same frame as `data-open="true"`: the rail starts expanding already in
    // the top layer, pinned where it was, so nothing jumps.
    promote(layer);
    pinNav(layout, nav);
    const unlock = lockScroll();

    // Focus moves in when the rail was opened from outside (e.g. an app-bar
    // menu button for a hidden rail): the current destination, else the first.
    if (!nav.contains(document.activeElement)) {
      const target =
        nav.querySelector<HTMLElement>(`${ITEM}[aria-current]`) ??
        getTabbables(nav)[0];
      target?.focus({ preventScroll: true });
    }

    const popEscape = pushEscapeLayer(() => setExpanded(false));

    // Keep Tab inside while the rail covers the page.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || event.defaultPrevented) return;
      const tabbables = getTabbables(nav);
      const first = tabbables[0];
      const last = tabbables[tabbables.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !nav.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (active === last || !nav.contains(active))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    // MD3 samples close the modal rail once a destination is chosen.
    const onClick = (event: MouseEvent) => {
      if (!collapseOnSelectRef.current) return;
      const item = (event.target as Element | null)?.closest(ITEM);
      if (
        item &&
        nav.contains(item) &&
        !item.matches(":disabled,[aria-disabled=true]")
      ) {
        setExpanded(false);
      }
    };

    const onResize = () => pinNav(layout, nav);

    document.addEventListener("keydown", onKeyDown);
    nav.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);

    return () => {
      popEscape();
      document.removeEventListener("keydown", onKeyDown);
      nav.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);

      // A hidden rail is about to slide away: give focus back first.
      if (
        hideActive &&
        nav.contains(document.activeElement) &&
        returnTo?.isConnected &&
        !nav.contains(returnTo)
      ) {
        returnTo.focus({ preventScroll: true });
      }

      // Let the collapse play in the top layer, then put the rail back in
      // place — unless it re-opened meanwhile (a newer generation).
      void Promise.resolve()
        .then(() => settle(nav))
        .then(() => {
          unlock();
          // Deliberately the *latest* generation: a re-open supersedes this.
          // eslint-disable-next-line react-hooks/exhaustive-deps
          if (generation.current !== current) return;
          demote(layer);
          unpinNav(nav);
        });
    };
  }, [modalActive, open, hideActive, setExpanded]);

  return {
    open,
    navId,
    modalActive,
    hideActive,
    setExpanded,
    toggle,
    layoutRef,
    layerRef,
    navRef,
  };
};
