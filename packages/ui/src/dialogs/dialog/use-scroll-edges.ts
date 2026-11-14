"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Marks a scroll region's wrapper with `data-overflow-top` /
 * `data-overflow-bottom` while content is scrolled away above / below
 * (Material Web's two `IntersectionObserver` anchors), plus `data-scrollable`
 * while it overflows at all. Written straight to the DOM — scrolling never
 * re-renders. Drives the scroll dividers and the full-screen header's
 * on-scroll color.
 */
export const useScrollEdges = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const scroller = scrollerRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    if (!wrapper || !scroller || !top || !bottom) return;

    const state = { top: true, bottom: true };
    const paint = () => {
      wrapper.toggleAttribute("data-overflow-top", !state.top);
      wrapper.toggleAttribute("data-overflow-bottom", !state.bottom);
      wrapper.toggleAttribute("data-scrollable", !(state.top && state.bottom));
    };

    if (typeof IntersectionObserver === "undefined") {
      const measure = () => {
        state.top = scroller.scrollTop <= 0;
        state.bottom =
          scroller.scrollTop + scroller.clientHeight >=
          scroller.scrollHeight - 1;
        paint();
      };
      measure();
      scroller.addEventListener("scroll", measure, { passive: true });
      return () => scroller.removeEventListener("scroll", measure);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === top) state.top = entry.isIntersecting;
          if (entry.target === bottom) state.bottom = entry.isIntersecting;
        }
        paint();
      },
      { root: scroller },
    );
    observer.observe(top);
    observer.observe(bottom);
    return () => observer.disconnect();
  }, []);

  return { wrapperRef, scrollerRef, topRef, bottomRef };
};
