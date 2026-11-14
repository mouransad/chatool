"use client";

import {
  useCallback,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  DialogRootContext,
  type DialogRootContextValue,
} from "./dialog-context";
import {
  type DialogChangeDetails,
  type DialogChangeReason,
  type DialogProps,
} from "./dialog.types";

/** Dismissals an async action's `hold()` suppresses. */
const SOFT: ReadonlySet<DialogChangeReason> = new Set([
  "escape-key",
  "scrim",
  "close-button",
]);

/**
 * MD3 **dialog** — "a modal window that appears in front of app content to
 * provide critical information or ask for a decision". The root of the
 * composable parts: it owns the open state and renders no element itself.
 *
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild><Button>Delete…</Button></DialogTrigger>
 *   <DialogContent>
 *     <DialogHeadline>Permanently delete?</DialogHeadline>
 *     <DialogSupportingText>
 *       Deleting the selected messages will also remove them from synced devices.
 *     </DialogSupportingText>
 *     <DialogActions>
 *       <DialogAction>Cancel</DialogAction>
 *       <DialogAction value="delete" onClick={remove}>Delete</DialogAction>
 *     </DialogActions>
 *   </DialogContent>
 * </Dialog>
 * ```
 *
 * Open state is controlled (`open` + `onOpenChange`) or not (`defaultOpen`).
 * Every change request carries a `reason`, the `returnValue` and a
 * `cancel()` (a "Discard changes?" guard works without controlling it);
 * `onOpenChangeComplete` fires after the motion. For one-off prompts use the
 * imperative `dialog.confirm()` / `dialog.alert()` with a `DialogHost`.
 */
const Dialog = ({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onOpenChangeComplete,
}: DialogProps) => {
  const [inner, setInner] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : inner;
  const [mounted, setMounted] = useState(false);

  const triggerRef = useRef<HTMLElement | null>(null);
  const contentId = useId();

  // Latest callbacks / values without re-creating the context.
  const latest = useRef({
    open,
    controlled,
    onOpenChange,
    onOpenChangeComplete,
  });
  useLayoutEffect(() => {
    latest.current = { open, controlled, onOpenChange, onOpenChangeComplete };
  });

  const holds = useRef(0);
  const hold = useCallback(() => {
    holds.current += 1;
    let released = false;
    return () => {
      if (released) return;
      released = true;
      holds.current -= 1;
    };
  }, []);
  const isHeld = useCallback(() => holds.current > 0, []);

  const request = useCallback<DialogRootContextValue["request"]>(
    (next, reason, options = {}) => {
      const current = latest.current;
      if (next === current.open) return;
      if (!next && holds.current > 0 && SOFT.has(reason)) return;

      let canceled = false;
      const details: DialogChangeDetails = {
        reason,
        returnValue: options.returnValue,
        event: options.event,
        cancel: () => {
          canceled = true;
        },
      };
      current.onOpenChange?.(next, details);
      if (canceled) return;
      if (!current.controlled) setInner(next);
    },
    [],
  );

  const complete = useCallback((value: boolean) => {
    latest.current.onOpenChangeComplete?.(value);
  }, []);

  const value = useMemo<DialogRootContextValue>(
    () => ({
      open,
      request,
      hold,
      isHeld,
      complete,
      triggerRef,
      contentId,
      mounted,
      setMounted,
    }),
    [open, request, hold, isHeld, complete, contentId, mounted],
  );

  return <DialogRootContext value={value}>{children}</DialogRootContext>;
};

export default Dialog;
