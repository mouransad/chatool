/*
 * Page **scroll lock** shared by modal overlays (dialogs today; sheets and
 * modal side sheets later). MD3 dialogs: "Dialogs don't scroll with elements
 * outside of the dialog, such as the background."
 *
 * A native modal `<dialog>` makes the page inert, but the wheel / touch
 * scroll still chains from the top layer to the document. Locking sets
 * `overflow: hidden` on `<html>` while **any** lock is held (a counter, so
 * stacked dialogs release it only when the last one closes) and keeps the
 * layout from jumping when the scrollbar disappears:
 *
 * - `scrollbar-gutter: stable` where supported (the gutter stays reserved,
 *   nothing reflows);
 * - otherwise an inline-end padding as wide as the scrollbar was.
 *
 * Inline styles are saved and restored exactly, so a page that styles
 * `<html>` itself is left as it was.
 */

let locks = 0;
let restore: (() => void) | null = null;

const supportsGutter = () =>
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("scrollbar-gutter", "stable");

const apply = () => {
  const root = document.documentElement;
  const { style } = root;
  const scrollbar = window.innerWidth - root.clientWidth;
  const saved = {
    overflow: style.overflow,
    scrollbarGutter: style.getPropertyValue("scrollbar-gutter"),
    paddingInlineEnd: style.paddingInlineEnd,
  };

  if (scrollbar > 0) {
    if (supportsGutter()) {
      style.setProperty("scrollbar-gutter", "stable");
    } else {
      const current = Number.parseFloat(
        getComputedStyle(root).paddingInlineEnd,
      );
      style.paddingInlineEnd = `${(Number.isNaN(current) ? 0 : current) + scrollbar}px`;
    }
  }
  style.overflow = "hidden";

  return () => {
    style.overflow = saved.overflow;
    if (saved.scrollbarGutter) {
      style.setProperty("scrollbar-gutter", saved.scrollbarGutter);
    } else {
      style.removeProperty("scrollbar-gutter");
    }
    style.paddingInlineEnd = saved.paddingInlineEnd;
  };
};

/**
 * Locks page scroll until the returned function is called (idempotent).
 * No-op on the server.
 */
export const lockScroll = () => {
  if (typeof document === "undefined") return () => {};
  locks += 1;
  if (locks === 1) restore = apply();

  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) {
      restore?.();
      restore = null;
    }
  };
};
