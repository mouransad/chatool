import { cva } from "class-variance-authority";

import {
  MOTION,
  WINDOW_CLASSES,
  isResponsiveObject,
  itemColors,
  type NavigationResponsive,
  type NavigationWindowClass,
} from "../config";
import {
  type NavigationBarArrangement,
  type NavigationBarItemLayout,
} from "./navigation-bar.types";

/*
 * MD3 Expressive **navigation bar** (the "flexible" navigation bar — Compose
 * `ShortNavigationBar`; the 80dp baseline bar is no longer recommended):
 *
 * - container 64dp tall, `surface-container`, full window width, square
 *   corners; padded by the bottom / side safe areas (Compose's
 *   `systemBarsForVisualComponents.only(Horizontal + Bottom)`);
 * - **vertical** items: 6dp top / bottom, a 56 × 32dp indicator around the
 *   24dp icon, the label 4dp below (label-medium);
 * - **horizontal** items: 12dp top / bottom, a 40dp-tall indicator hugging
 *   icon + 4dp + label with 16dp side padding (label-medium).
 *
 * Item layout is a set of inherited locals (see `../config.ts`), swapped per
 * MD3 window class in `min-width` media queries — literal class maps, so
 * Tailwind sees every class and it all stays CSS.
 */

/** Vertical items (+ the equal-width arrangement `auto` pairs with them). */
const VERTICAL =
  "[--_ni-pt:0.375rem] [--_ni-pb:0.375rem] [--_ni-fh:2rem] [--_ni-lmax:0px] [--_ni-lgap:0px] [--_ni-lo:0] [--_ni-tl-rows:1fr] [--_ni-tl-mt:0.25rem] [--_ni-tl-o:1] [--_nb-w:100%] [--_nb-umin:0px] [--_nb-lmin:0px]";

/** Horizontal items (+ the centered arrangement `auto` pairs with them). */
const HORIZONTAL =
  "[--_ni-pt:0.75rem] [--_ni-pb:0.75rem] [--_ni-fh:2.5rem] [--_ni-lmax:none] [--_ni-lgap:0.25rem] [--_ni-lo:1] [--_ni-tl-rows:0fr] [--_ni-tl-mt:0px] [--_ni-tl-o:0] [--_nb-w:var(--_nb-cw,100%)] [--_nb-umin:max-content] [--_nb-lmin:max-content]";

type Breakpoint = Exclude<NavigationWindowClass, "compact">;

const LAYOUT_AT: Record<Breakpoint, Record<NavigationBarItemLayout, string>> = {
  medium: {
    vertical:
      "min-[600px]:[--_ni-pt:0.375rem] min-[600px]:[--_ni-pb:0.375rem] min-[600px]:[--_ni-fh:2rem] min-[600px]:[--_ni-lmax:0px] min-[600px]:[--_ni-lgap:0px] min-[600px]:[--_ni-lo:0] min-[600px]:[--_ni-tl-rows:1fr] min-[600px]:[--_ni-tl-mt:0.25rem] min-[600px]:[--_ni-tl-o:1] min-[600px]:[--_nb-w:100%] min-[600px]:[--_nb-umin:0px] min-[600px]:[--_nb-lmin:0px]",
    horizontal:
      "min-[600px]:[--_ni-pt:0.75rem] min-[600px]:[--_ni-pb:0.75rem] min-[600px]:[--_ni-fh:2.5rem] min-[600px]:[--_ni-lmax:none] min-[600px]:[--_ni-lgap:0.25rem] min-[600px]:[--_ni-lo:1] min-[600px]:[--_ni-tl-rows:0fr] min-[600px]:[--_ni-tl-mt:0px] min-[600px]:[--_ni-tl-o:0] min-[600px]:[--_nb-w:var(--_nb-cw,100%)] min-[600px]:[--_nb-umin:max-content] min-[600px]:[--_nb-lmin:max-content]",
  },
  expanded: {
    vertical:
      "min-[840px]:[--_ni-pt:0.375rem] min-[840px]:[--_ni-pb:0.375rem] min-[840px]:[--_ni-fh:2rem] min-[840px]:[--_ni-lmax:0px] min-[840px]:[--_ni-lgap:0px] min-[840px]:[--_ni-lo:0] min-[840px]:[--_ni-tl-rows:1fr] min-[840px]:[--_ni-tl-mt:0.25rem] min-[840px]:[--_ni-tl-o:1] min-[840px]:[--_nb-w:100%] min-[840px]:[--_nb-umin:0px] min-[840px]:[--_nb-lmin:0px]",
    horizontal:
      "min-[840px]:[--_ni-pt:0.75rem] min-[840px]:[--_ni-pb:0.75rem] min-[840px]:[--_ni-fh:2.5rem] min-[840px]:[--_ni-lmax:none] min-[840px]:[--_ni-lgap:0.25rem] min-[840px]:[--_ni-lo:1] min-[840px]:[--_ni-tl-rows:0fr] min-[840px]:[--_ni-tl-mt:0px] min-[840px]:[--_ni-tl-o:0] min-[840px]:[--_nb-w:var(--_nb-cw,100%)] min-[840px]:[--_nb-umin:max-content] min-[840px]:[--_nb-lmin:max-content]",
  },
  large: {
    vertical:
      "min-[1200px]:[--_ni-pt:0.375rem] min-[1200px]:[--_ni-pb:0.375rem] min-[1200px]:[--_ni-fh:2rem] min-[1200px]:[--_ni-lmax:0px] min-[1200px]:[--_ni-lgap:0px] min-[1200px]:[--_ni-lo:0] min-[1200px]:[--_ni-tl-rows:1fr] min-[1200px]:[--_ni-tl-mt:0.25rem] min-[1200px]:[--_ni-tl-o:1] min-[1200px]:[--_nb-w:100%] min-[1200px]:[--_nb-umin:0px] min-[1200px]:[--_nb-lmin:0px]",
    horizontal:
      "min-[1200px]:[--_ni-pt:0.75rem] min-[1200px]:[--_ni-pb:0.75rem] min-[1200px]:[--_ni-fh:2.5rem] min-[1200px]:[--_ni-lmax:none] min-[1200px]:[--_ni-lgap:0.25rem] min-[1200px]:[--_ni-lo:1] min-[1200px]:[--_ni-tl-rows:0fr] min-[1200px]:[--_ni-tl-mt:0px] min-[1200px]:[--_ni-tl-o:0] min-[1200px]:[--_nb-w:var(--_nb-cw,100%)] min-[1200px]:[--_nb-umin:max-content] min-[1200px]:[--_nb-lmin:max-content]",
  },
  extraLarge: {
    vertical:
      "min-[1600px]:[--_ni-pt:0.375rem] min-[1600px]:[--_ni-pb:0.375rem] min-[1600px]:[--_ni-fh:2rem] min-[1600px]:[--_ni-lmax:0px] min-[1600px]:[--_ni-lgap:0px] min-[1600px]:[--_ni-lo:0] min-[1600px]:[--_ni-tl-rows:1fr] min-[1600px]:[--_ni-tl-mt:0.25rem] min-[1600px]:[--_ni-tl-o:1] min-[1600px]:[--_nb-w:100%] min-[1600px]:[--_nb-umin:0px] min-[1600px]:[--_nb-lmin:0px]",
    horizontal:
      "min-[1600px]:[--_ni-pt:0.75rem] min-[1600px]:[--_ni-pb:0.75rem] min-[1600px]:[--_ni-fh:2.5rem] min-[1600px]:[--_ni-lmax:none] min-[1600px]:[--_ni-lgap:0.25rem] min-[1600px]:[--_ni-lo:1] min-[1600px]:[--_ni-tl-rows:0fr] min-[1600px]:[--_ni-tl-mt:0px] min-[1600px]:[--_ni-tl-o:0] min-[1600px]:[--_nb-w:var(--_nb-cw,100%)] min-[1600px]:[--_nb-umin:max-content] min-[1600px]:[--_nb-lmin:max-content]",
  },
};

/** The default MD3 adaptive layout: vertical items, horizontal from medium. */
export const DEFAULT_ITEM_LAYOUT: Partial<
  Record<NavigationWindowClass, NavigationBarItemLayout>
> = { compact: "vertical", medium: "horizontal" };

/**
 * Item-layout classes for a (possibly responsive) `itemLayout`: the compact
 * base plus one media-query fragment per window class that sets a value.
 */
export const navigationBarLayoutClasses = (
  itemLayout: NavigationResponsive<NavigationBarItemLayout> = DEFAULT_ITEM_LAYOUT,
): string => {
  if (!isResponsiveObject(itemLayout)) {
    return itemLayout === "horizontal" ? HORIZONTAL : VERTICAL;
  }
  const classes = [
    (itemLayout.compact ?? "vertical") === "horizontal" ? HORIZONTAL : VERTICAL,
  ];
  for (const windowClass of WINDOW_CLASSES) {
    if (windowClass === "compact") continue;
    const value = itemLayout[windowClass];
    if (value) classes.push(LAYOUT_AT[windowClass][value]);
  }
  return classes.join(" ");
};

/**
 * An explicit `arrangement` wins over the one `auto` pairs with each layout
 * (it re-sets the same locals at a higher priority: `--_nb-a*` are read
 * first, see `UL` / `LI`).
 */
const ARRANGEMENT: Record<NavigationBarArrangement, string> = {
  auto: "",
  equal: "[--_nb-aw:100%] [--_nb-aumin:0px] [--_nb-almin:0px]",
  centered:
    "[--_nb-aw:var(--_nb-cw,100%)] [--_nb-aumin:max-content] [--_nb-almin:max-content]",
};

/**
 * Hidden — `visible={false}`, or scrolled away by the `hideOnScroll` island
 * (`data-scroll-hidden`, ignored while focus is inside). Leaving uses MD3's
 * emphasized-accelerate (get out of the way); coming back, the container's
 * own emphasized-decelerate transition.
 */
const HIDDEN =
  "translate-y-[calc(100%_+_1px)] [transition:translate_var(--md-sys-motion-duration-short4,200ms)_var(--md-sys-motion-easing-emphasized-accelerate,cubic-bezier(0.3,0,0.8,0.15))]";
const SCROLL_HIDDEN =
  "data-[scroll-hidden]:not-focus-within:translate-y-[calc(100%_+_1px)] data-[scroll-hidden]:not-focus-within:[transition:translate_var(--md-sys-motion-duration-short4,200ms)_var(--md-sys-motion-easing-emphasized-accelerate,cubic-bezier(0.3,0,0.8,0.15))]";

const BASE = `group/nav-bar relative flex w-full shrink-0 flex-col bg-[var(--md-comp-nav-bar-container-color,var(--md-sys-color-surface-container))] text-on-surface rounded-[var(--md-comp-nav-bar-container-shape,0px)] shadow-[var(--md-comp-nav-bar-container-shadow,none)] [transition:translate_var(--md-sys-motion-duration-medium1,250ms)_var(--md-sys-motion-easing-emphasized-decelerate,cubic-bezier(0.05,0.7,0.1,1))] motion-reduce:transition-none forced-colors:border-t forced-colors:border-solid forced-colors:border-[CanvasText] ${MOTION} ${itemColors("nav-bar")} ${SCROLL_HIDDEN}`;

/** The navigation bar container (`<nav>`). */
export const navigationBarVariants = cva(BASE, {
  variants: {
    arrangement: ARRANGEMENT,
    position: {
      static: "",
      fixed: "inset-x-0 bottom-0 fixed z-[var(--md-comp-nav-bar-z-index,10)]",
      sticky: "bottom-0 sticky z-[var(--md-comp-nav-bar-z-index,10)]",
    },
    safeArea: {
      true: "pr-[env(safe-area-inset-right,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)]",
      false: "",
    },
    visible: { true: "", false: HIDDEN },
  },
  defaultVariants: {
    arrangement: "auto",
    position: "static",
    safeArea: true,
    visible: true,
  },
});

/**
 * The item list. Centered: `(n + 3) × 10%` of the width (Compose's
 * `calculateCenteredContentHorizontalPadding`: 60 / 70 / 80 / 90% for 3–6
 * items), never narrower than its items' natural width.
 */
export const NAVIGATION_BAR_LIST =
  "m-0 mx-auto flex min-h-[var(--md-comp-nav-bar-container-height,4rem)] max-w-full list-none p-0 w-[var(--_nb-aw,var(--_nb-w,100%))] min-w-[var(--_nb-aumin,var(--_nb-umin,0px))]";

/** Each item's `<li>`: an equal share of the list, never squeezed when centered. */
export const NAVIGATION_BAR_ITEM =
  "flex-1 basis-0 min-w-[var(--_nb-almin,var(--_nb-lmin,0px))]";

/** `(n + 3) × 10%` for 3–6 items (Compose); full width otherwise. */
export const centeredWidth = (count: number): string =>
  count >= 1 && count <= 6 ? `${(count + 3) * 10}%` : "100%";
