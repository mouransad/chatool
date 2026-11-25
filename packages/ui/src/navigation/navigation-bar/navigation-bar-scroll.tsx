"use client";

import { useEffect, useRef } from "react";

/*
 * Keep this island free of imports from `config.ts` / the variants files (a
 * module shared with the server entry would be hoisted into a common chunk
 * and lose the `"use client"` boundary).
 */

interface NavigationBarScrollProps {
  /** CSS selector of the scroll container to watch (default: the window). */
  scrollContainer?: string;
}

/** Scroll distance (px) that must accumulate in one direction to toggle. */
const THRESHOLD = 8;

/**
 * The navigation bar's `hideOnScroll` behavior (MD3: "scrolling downward can
 * hide the navigation bar; scrolling upward reveals it"). Renders nothing:
 * it attaches to its parent `<nav>` and toggles `data-scroll-hidden`, which
 * the bar's CSS turns into a slide (and ignores while focus is inside, so a
 * keyboard user tabbing into a hidden bar brings it back). Writing an
 * attribute instead of React state means no re-render per scroll.
 */
const NavigationBarScroll = ({ scrollContainer }: NavigationBarScrollProps) => {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = markerRef.current?.parentElement;
    if (!bar) return;

    const element = scrollContainer
      ? document.querySelector<HTMLElement>(scrollContainer)
      : null;
    if (scrollContainer && !element) return;
    const target: HTMLElement | Window = element ?? window;
    const position = () => (element ? element.scrollTop : window.scrollY);

    let last = position();
    let travel = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const now = position();
      const delta = now - last;
      last = now;
      // Accumulate travel in one direction; a direction change restarts it.
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;

      if (now <= 0) {
        bar.removeAttribute("data-scroll-hidden");
      } else if (travel > THRESHOLD) {
        bar.setAttribute("data-scroll-hidden", "");
      } else if (travel < -THRESHOLD) {
        bar.removeAttribute("data-scroll-hidden");
      }
    };

    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    target.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      if (frame !== 0) cancelAnimationFrame(frame);
      bar.removeAttribute("data-scroll-hidden");
    };
  }, [scrollContainer]);

  return <span ref={markerRef} hidden data-slot="nav-bar-scroll" />;
};

export default NavigationBarScroll;
