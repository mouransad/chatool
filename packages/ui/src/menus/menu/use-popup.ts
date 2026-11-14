"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type * as React from "react";

import { getOverlayRoot, showInTopLayer } from "../../overlays/top-layer";
import { usePresence } from "../../overlays/use-presence";

/** Radix's floating wrapper around `Content` / `SubContent`. */
const WRAPPER = "data-radix-popper-content-wrapper";

/**
 * Puts Radix's popper wrapper into the browser's **top layer** (a native
 * `popover="manual"`, like every overlay in this package): above every
 * stacking context, `overflow` clip and modal `<dialog>`, with no `z-index`.
 * The user-agent `[popover]` box (inset 0, auto margins, border, padding,
 * Canvas colors, `overflow: auto`) is undone inline; Radix keeps writing its
 * own `position` / `transform` / `min-width`. Browsers without the Popover API
 * ignore the attribute and keep Radix's fixed + `z-index` positioning.
 */
const promote = (content: HTMLElement) => {
  const wrapper = content.parentElement;
  if (!wrapper?.hasAttribute(WRAPPER)) return;
  if (!wrapper.hasAttribute("popover")) {
    wrapper.setAttribute("popover", "manual");
    Object.assign(wrapper.style, {
      margin: "0",
      padding: "0",
      border: "0",
      background: "transparent",
      color: "inherit",
      overflow: "visible",
      right: "auto",
      bottom: "auto",
      width: "max-content",
      height: "auto",
    });
  }
  showInTopLayer(wrapper);
};

/**
 * The life cycle of a menu popup (`MenuContent` / `MenuSubContent`), which is
 * rendered with Radix's `forceMount` so **we** decide when it unmounts:
 *
 * - mount when `open` turns true, flip `status` to `open` one frame later —
 *   once Radix / Floating UI has placed it — so the enter transition runs
 *   from the closed look; on close keep it mounted until the exit
 *   transitions finish (`usePresence`, the overlay family's helper);
 * - promote it into the top layer as it mounts (`ref`);
 * - mark it `data-visited` once focus or the pointer has been inside it
 *   (the active / inactive shape morph);
 * - on close, hand focus straight back (`restoreFocus`) instead of waiting
 *   for the exit to finish, when it is still inside the popup.
 */
export const usePopup = (open: boolean, restoreFocus?: () => void) => {
  const [ready, setReady] = useState(false);
  const { mounted, status, nodeRef } = usePresence(open, ready);

  useLayoutEffect(() => {
    if (!mounted) {
      setReady(false);
      return;
    }
    if (ready) return;
    // One frame lets Floating UI place it (its first pass is async). The
    // timeout covers pages where frames are paused (a background tab).
    const done = () => setReady(true);
    const frame = requestAnimationFrame(done);
    const timer = window.setTimeout(done, 50);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [mounted, ready]);

  useEffect(() => {
    if (open || !restoreFocus) return;
    const node = nodeRef.current;
    if (node?.contains(node.ownerDocument.activeElement)) restoreFocus();
  }, [open, restoreFocus, nodeRef]);

  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      nodeRef.current = node;
      if (node) promote(node);
    },
    [nodeRef],
  );

  // Focus *or* the pointer (Compose's `hasBeenHovered`): focus events don't
  // fire while the window itself isn't focused.
  const visit = useCallback((event: React.SyntheticEvent<HTMLDivElement>) => {
    event.currentTarget.dataset.visited = "";
  }, []);

  return { mounted, status, ref, visit };
};

/** The portal root for a popup anchored to `anchor` (client only). */
export const overlayRoot = (anchor: Element | null) =>
  typeof document === "undefined" ? undefined : getOverlayRoot(anchor);
