"use client";

import { useEffect, useRef } from "react";

/*
 * Keep this island free of imports from `config.ts` / the variants files: a
 * module shared with a server entry would be hoisted into a common chunk and
 * the `"use client"` boundary (entry-level in tsdown) would be lost.
 */

interface NavigationKeysProps {
  /**
   * Which arrows move between items: `horizontal` (←/→, mirrored in RTL) for
   * a navigation bar, `vertical` (↑/↓) for a navigation rail.
   */
  orientation: "horizontal" | "vertical";
}

const ITEM = "[data-nav-item]";

/** An item that can't take focus right now (disabled, inert, hidden). */
const isUnavailable = (element: HTMLElement) => {
  if (element.matches(":disabled,[aria-disabled=true]")) return true;
  if (element.closest("[inert]")) return true;
  if (typeof element.checkVisibility === "function") {
    return !element.checkVisibility({ visibilityProperty: true });
  }
  return element.getClientRects().length === 0;
};

/**
 * Arrow-key navigation between navigation items — an **addition** to Tab, not
 * a roving tabindex: MD3 navigation bar accessibility asks for "Tab — move
 * between navigation items", and the rail for "Tab / Arrows". Every item stays
 * in the Tab order (they're links in a `<nav>` landmark, not ARIA tabs), and
 * the arrows, Home and End move focus between them as a shortcut. Activation
 * stays native (Enter on a link; Enter / Space on a button).
 *
 * Renders nothing; it attaches one `keydown` listener to its parent (the
 * container's item list) so the container itself needs no event wiring and
 * stays a Server Component.
 */
const NavigationKeys = ({ orientation }: NavigationKeysProps) => {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = markerRef.current?.parentElement;
    if (!root) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const current = target?.closest<HTMLElement>(ITEM);
      if (!current || !root.contains(current)) return;
      // Items of a nested list (e.g. a rail section) belong to the same
      // sequence: collect from the root, in document order.
      const items = Array.from(root.querySelectorAll<HTMLElement>(ITEM)).filter(
        (item) => item === current || !isUnavailable(item),
      );
      const index = items.indexOf(current);
      if (index === -1) return;

      const rtl = getComputedStyle(root).direction === "rtl";
      const back =
        orientation === "horizontal"
          ? rtl
            ? "ArrowRight"
            : "ArrowLeft"
          : "ArrowUp";
      const forward =
        orientation === "horizontal"
          ? rtl
            ? "ArrowLeft"
            : "ArrowRight"
          : "ArrowDown";

      let next: number;
      if (event.key === back) next = index - 1;
      else if (event.key === forward) next = index + 1;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = items.length - 1;
      else return;

      // Wrap around, like MD3's other item sets.
      next = (next + items.length) % items.length;
      event.preventDefault();
      items[next]?.focus();
    };

    root.addEventListener("keydown", onKeyDown);
    return () => root.removeEventListener("keydown", onKeyDown);
  }, [orientation]);

  return <span ref={markerRef} hidden data-slot="nav-keys" />;
};

export default NavigationKeys;
