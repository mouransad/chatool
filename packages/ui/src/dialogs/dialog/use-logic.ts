"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type * as React from "react";

import { getTabbables } from "../../overlays/focus";
import { lockScroll } from "../../overlays/scroll-lock";
import {
  COMPACT_QUERY,
  type DialogLayout,
  type DialogVariant,
} from "../config";
import {
  type DialogContentContextValue,
  type DialogRootContextValue,
} from "./dialog-context";
import {
  type DialogChangeReason,
  type DialogContentProps,
  type DialogInitialFocus,
  type DialogReturnFocus,
} from "./dialog.types";

/** Finish an exit anyway if its animations never report back. */
const EXIT_FALLBACK = 1000;

/* ---------------------------- window class ---------------------------- */

const subscribeCompact = (onChange: () => void) => {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const media = window.matchMedia(COMPACT_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getCompact = () =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(COMPACT_QUERY).matches
    : false;
const getServerCompact = () => false;

/** Resolves `adaptive` by MD3's window classes (compact < 600dp). */
const useLayout = (variant: DialogVariant): DialogLayout => {
  const compact = useSyncExternalStore(
    subscribeCompact,
    getCompact,
    getServerCompact,
  );
  if (variant === "adaptive") return compact ? "full-screen" : "basic";
  return variant;
};

/* -------------------------------- focus -------------------------------- */

const activeElement = (): HTMLElement | null => {
  if (typeof document === "undefined") return null;
  let element = document.activeElement;
  while (element?.shadowRoot?.activeElement) {
    element = element.shadowRoot.activeElement;
  }
  return element instanceof HTMLElement && element !== document.body
    ? element
    : null;
};

const resolveTarget = (
  target: DialogInitialFocus | DialogReturnFocus | undefined,
): HTMLElement | null | undefined => {
  if (typeof target === "function") return target() ?? null;
  if (target && typeof target === "object") return target.current;
  return undefined;
};

/** A cancelable event for the consumer's `on…AutoFocus` hooks. */
const focusEvent = (type: string) => new Event(type, { cancelable: true });

const focusInitial = (
  surface: HTMLElement,
  root: HTMLElement,
  initialFocus: DialogInitialFocus,
) => {
  const explicit = resolveTarget(initialFocus);
  if (explicit) {
    explicit.focus();
    return;
  }
  if (initialFocus === "surface") {
    surface.focus();
    return;
  }
  if (initialFocus === "auto") {
    const marked = root.querySelector<HTMLElement>(
      "[data-autofocus]:not([data-autofocus='false']),[autofocus]",
    );
    if (marked) {
      marked.focus();
      return;
    }
  }
  // MD3: "focus should automatically land on the first interactive element".
  const [first] = getTabbables(surface);
  (first ?? surface).focus();
};

/* -------------------------------- logic -------------------------------- */

interface Options {
  root: DialogRootContextValue;
  props: Pick<
    DialogContentProps,
    | "variant"
    | "density"
    | "role"
    | "dismissible"
    | "closeOnEscape"
    | "closeOnScrimClick"
    | "initialFocus"
    | "returnFocus"
    | "trapFocus"
    | "keepMounted"
    | "describe"
    | "onEscapeKeyDown"
    | "onScrimClick"
    | "onOpenAutoFocus"
    | "onCloseAutoFocus"
  >;
}

/**
 * Everything `DialogContent` does, around a native `<dialog>`:
 *
 * 1. **Life cycle.** `open` → render (if not kept mounted) → `showModal()`
 *    (top layer, page inert, page scroll locked) → flush the closed styles
 *    → `data-state="open"` so the CSS enter transitions run → initial
 *    focus. `open = false` → `data-state="closed"` → wait for every exit
 *    animation in the subtree (or a timeout) → `close(returnValue)` →
 *    unlock → return focus → unmount → `onOpenChangeComplete`. Reopening
 *    mid-exit reverses from where it is.
 * 2. **Dismissal.** Escape / the back gesture arrive as the native `cancel`
 *    event, which only fires when no inner overlay (tooltip, menu) consumed
 *    the key first; a press that starts **and** ends on the scrim is a light
 *    dismiss. Both are vetoable (`dismissible`, the `on…` callbacks,
 *    `hold()`, `onOpenChange`'s `cancel()`). A dialog the browser closes on
 *    its own (Chrome's close-request abuse guard) is reconciled.
 * 3. **Focus.** Initial focus per MD3 / APG, Tab / Shift+Tab cycle inside,
 *    focus returns to the trigger (or what had it) once closed.
 * 4. **Forms.** A `<form method="dialog">` submit closes it with the
 *    submitter's `value` as `returnValue`, after the exit motion.
 * 5. **ARIA.** `aria-labelledby` / `aria-describedby` follow the registered
 *    headline / supporting texts.
 */
export const useLogic = ({ root, props }: Options) => {
  const {
    variant = "basic",
    density = "default",
    role: roleProp,
    dismissible = true,
    closeOnEscape = dismissible,
    closeOnScrimClick = dismissible,
    initialFocus = "auto",
    returnFocus = true,
    trapFocus = true,
    keepMounted = false,
    describe = true,
    onEscapeKeyDown,
    onScrimClick,
    onOpenAutoFocus,
    onCloseAutoFocus,
  } = props;

  const { open } = root;
  const layout = useLayout(variant);
  const role = roleProp ?? (layout === "basic" ? "alertdialog" : "dialog");

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);

  // Latest props for the DOM handlers.
  const latest = useRef({
    initialFocus,
    returnFocus,
    onOpenAutoFocus,
    onCloseAutoFocus,
  });
  useLayoutEffect(() => {
    latest.current = {
      initialFocus,
      returnFocus,
      onOpenAutoFocus,
      onCloseAutoFocus,
    };
  });

  /* ------------------------- presence + motion ------------------------- */

  const [mounted, setMounted] = useState(open || keepMounted);
  const [status, setStatus] = useState<"open" | "closed">("closed");
  // Bumped to re-run the open effect when a vetoed native close must reopen.
  const [reopen, setReopen] = useState(0);
  if (open && !mounted) setMounted(true);
  if (keepMounted && !mounted) setMounted(true);
  if (!open && status === "open") setStatus("closed");

  const returnValueRef = useRef<string | undefined>(undefined);
  const returnTargetRef = useRef<HTMLElement | null>(null);
  const unlockRef = useRef<(() => void) | null>(null);
  const closingByUs = useRef(false);

  const { setMounted: setRootMounted, complete, triggerRef } = root;
  useEffect(() => {
    setRootMounted(mounted);
  }, [mounted, setRootMounted]);

  const restoreFocus = useCallback(() => {
    const event = focusEvent("dialog.closeAutoFocus");
    latest.current.onCloseAutoFocus?.(event);
    if (event.defaultPrevented) return;
    const option = latest.current.returnFocus;
    if (option === false) return;
    const explicit = resolveTarget(option);
    const trigger = triggerRef.current;
    const target =
      explicit ??
      (trigger?.isConnected ? trigger : null) ??
      (returnTargetRef.current?.isConnected ? returnTargetRef.current : null);
    const current = activeElement();
    // Only move focus that is lost or still inside the dialog.
    if (current && dialogRef.current && !dialogRef.current.contains(current)) {
      return;
    }
    target?.focus();
  }, [triggerRef]);

  /** Final step of a close: leave the top layer, unlock, hand focus back. */
  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      closingByUs.current = true;
      dialog.close(returnValueRef.current ?? "");
      closingByUs.current = false;
    }
    unlockRef.current?.();
    unlockRef.current = null;
    restoreFocus();
    returnValueRef.current = undefined;
    if (!keepMounted) setMounted(false);
    complete(false);
  }, [complete, keepMounted, restoreFocus]);

  // Open: showModal → flush → data-state=open → initial focus.
  useLayoutEffect(() => {
    if (!open || !mounted) return;
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    if (!dialog || !surface) return;

    const wasOpen = dialog.open;
    if (!wasOpen) {
      returnTargetRef.current = activeElement();
      try {
        dialog.showModal();
      } catch {
        // Not connected / already open non-modally: show what we can.
        if (!dialog.open) dialog.setAttribute("open", "");
      }
      unlockRef.current ??= lockScroll();
      const body = surface.querySelector<HTMLElement>(
        "[data-slot=dialog-body]",
      );
      if (body) body.scrollTop = 0;
    }

    // Reading layout commits the closed styles; flipping the state right
    // after is what makes the browser transition from them.
    void surface.offsetWidth;
    setStatus("open");

    if (!wasOpen) {
      const event = focusEvent("dialog.openAutoFocus");
      latest.current.onOpenAutoFocus?.(event);
      if (!event.defaultPrevented) {
        focusInitial(surface, dialog, latest.current.initialFocus);
      }
    }
  }, [open, mounted, reopen]);

  // Opened: report once the enter motion has finished.
  useEffect(() => {
    if (status !== "open") return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      complete(true);
    };
    const animations =
      typeof dialog.getAnimations === "function"
        ? dialog.getAnimations({ subtree: true })
        : [];
    void Promise.allSettled(animations.map((a) => a.finished)).then(finish);
    const timer = window.setTimeout(finish, EXIT_FALLBACK);
    return () => {
      done = true;
      window.clearTimeout(timer);
    };
  }, [status, complete]);

  // Close: wait for the exit motion, then finish.
  useEffect(() => {
    if (open) return;
    const dialog = dialogRef.current;
    if (!dialog?.open) {
      // Closed by the browser itself (reconciled), or never shown.
      if (unlockRef.current) finishClose();
      else if (mounted && !keepMounted) setMounted(false);
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      finishClose();
    };
    // `getAnimations()` flushes styles, so the exit transitions that
    // `data-state="closed"` just started are already in the list.
    const animations =
      typeof dialog.getAnimations === "function"
        ? dialog.getAnimations({ subtree: true })
        : [];
    void Promise.allSettled(animations.map((a) => a.finished)).then(finish);
    const timer = window.setTimeout(finish, EXIT_FALLBACK);
    return () => {
      settled = true;
      window.clearTimeout(timer);
    };
  }, [open, mounted, keepMounted, finishClose]);

  // Unmounted while open (the whole tree went away): release everything.
  useEffect(
    () => () => {
      unlockRef.current?.();
      unlockRef.current = null;
    },
    [],
  );

  /* ------------------------------ requests ------------------------------ */

  const close = useCallback<DialogContentContextValue["close"]>(
    (reason, returnValue, event) => {
      returnValueRef.current = returnValue;
      root.request(false, reason, { returnValue, event });
    },
    [root],
  );

  /* ------------------------------ handlers ------------------------------ */

  const ownsEvent = (event: React.SyntheticEvent) => {
    const target = event.target as Element | null;
    return target?.closest?.("dialog") === dialogRef.current;
  };

  // Escape / back gesture (native close request). We always take over so the
  // exit can animate; inner overlays that consumed Escape prevent this event.
  const onCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (event.target !== dialogRef.current) return;
    event.preventDefault();
    if (!closeOnEscape || root.isHeld()) return;
    // A fresh event: the native one is already default-prevented by us.
    const escape = new Event("dialog.escapeKeyDown", { cancelable: true });
    onEscapeKeyDown?.(escape);
    if (escape.defaultPrevented) return;
    close("escape-key", undefined, event.nativeEvent);
  };

  // The browser closed it by itself (e.g. a non-cancelable close request).
  const onClose = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (event.target !== dialogRef.current || closingByUs.current) return;
    if (!root.open) return;
    if (closeOnEscape) {
      returnValueRef.current = undefined;
      root.request(false, "escape-key", { event: event.nativeEvent });
      // If the request was vetoed, reopen.
      queueMicrotask(() => setReopen((n) => n + 1));
    } else {
      setReopen((n) => n + 1);
    }
  };

  const pressStartedOnScrim = useRef(false);
  const isScrim = (target: EventTarget | null) =>
    target === dialogRef.current ||
    (target instanceof Element && target.matches("[data-slot=dialog-scrim]"));

  const onPointerDown = (event: React.PointerEvent<HTMLDialogElement>) => {
    pressStartedOnScrim.current =
      ownsEvent(event) && isScrim(event.target) && event.button === 0;
  };

  const onClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const started = pressStartedOnScrim.current;
    pressStartedOnScrim.current = false;
    if (!started || !isScrim(event.target)) return;
    if (!closeOnScrimClick || root.isHeld()) return;
    onScrimClick?.(event);
    if (event.defaultPrevented) return;
    close("scrim", undefined, event.nativeEvent);
  };

  // Tab / Shift+Tab cycle (MD3 + APG): a native modal dialog lets Tab
  // escape to the browser UI after the last element.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab" || !trapFocus || event.defaultPrevented) return;
    if (!ownsEvent(event)) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const tabbables = getTabbables(dialog);
    if (tabbables.length === 0) {
      event.preventDefault();
      return;
    }
    const first = tabbables[0];
    const last = tabbables[tabbables.length - 1];
    const current = activeElement();
    if (event.shiftKey) {
      if (current === first || current === surfaceRef.current || !current) {
        event.preventDefault();
        last?.focus();
      }
    } else if (current === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  // `<form method="dialog">`: close with the submitter's value, animated.
  const onSubmit = (event: React.FormEvent<HTMLDialogElement>) => {
    if (event.defaultPrevented || !ownsEvent(event)) return;
    const form = event.target as HTMLFormElement;
    const native = event.nativeEvent as SubmitEvent;
    const submitter = native.submitter;
    const method = (
      submitter?.getAttribute("formmethod") ??
      form.getAttribute("method") ??
      ""
    ).toLowerCase();
    if (method !== "dialog") return;
    event.preventDefault();
    const value = submitter?.getAttribute("value") ?? undefined;
    close("form", value, native);
  };

  /* -------------------------------- ARIA -------------------------------- */

  const [labels, setLabels] = useState<string[]>([]);
  const [descriptions, setDescriptions] = useState<string[]>([]);
  const registerLabel = useCallback((id: string) => {
    setLabels((list) => [...list, id]);
    return () => setLabels((list) => list.filter((x) => x !== id));
  }, []);
  const registerDescription = useCallback((id: string) => {
    setDescriptions((list) => [...list, id]);
    return () => setDescriptions((list) => list.filter((x) => x !== id));
  }, []);

  const contentContext = useMemo<DialogContentContextValue>(
    () => ({
      layout,
      density,
      open,
      close,
      hold: root.hold,
      registerLabel,
      registerDescription,
      dialogRef,
    }),
    [
      layout,
      density,
      open,
      close,
      root.hold,
      registerLabel,
      registerDescription,
    ],
  );

  return {
    layout,
    role,
    mounted,
    status,
    dialogRef,
    surfaceRef,
    labelledBy: labels.length > 0 ? labels.join(" ") : undefined,
    describedBy:
      describe && descriptions.length > 0 ? descriptions.join(" ") : undefined,
    contentContext,
    handlers: {
      onCancel,
      onClose,
      onPointerDown,
      onClick,
      onKeyDown,
      onSubmit,
    },
  };
};

export type DialogLogic = ReturnType<typeof useLogic>;
export type { DialogChangeReason };
