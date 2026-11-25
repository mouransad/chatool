"use client";

import { useEffect, useRef } from "react";

import type { AppBarScrollBehavior } from "./app-bar.types";

const AppBarScroll = ({
  behavior,
  scrollContainer,
}: {
  behavior: Exclude<AppBarScrollBehavior, "none">;
  scrollContainer?: string;
}) => {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = marker.current?.parentElement;
    const frame = bar?.querySelector<HTMLElement>(
      ':scope > [data-slot="app-bar-frame"]',
    );
    const expanded = frame?.querySelector<HTMLElement>(
      ':scope > [data-slot="app-bar-expanded"]',
    );
    const scroller = scrollContainer
      ? document.getElementById(scrollContainer)
      : null;
    if (!bar || !frame || (scrollContainer && !scroller)) return;

    const target = scroller ?? window;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const position = () => Math.max(0, scroller?.scrollTop ?? window.scrollY);
    const collapses = !!expanded && behavior !== "pinned";
    const hides = !expanded && behavior === "enter-always";
    let limit = collapses
      ? expanded.offsetHeight
      : hides
        ? frame.offsetHeight
        : 0;
    let last = 0;
    let offset = 0;
    let request = 0;
    let appliedOffset = -1;
    let appliedLimit = -1;

    const update = () => {
      request = 0;
      const top = position();
      const delta = top - last;
      last = top;
      bar.toggleAttribute("data-app-bar-overlap", top > 0.5);

      if (!collapses && !hides) return;
      // Exit-until-collapsed tracks the start of the content. Enter-always
      // reveals the bar on any upward scroll, including inside nested panes.
      const desired =
        behavior === "exit-until-collapsed" ? top : offset + delta;
      offset = motion.matches ? 0 : Math.max(0, Math.min(top, limit, desired));
      if (appliedOffset === offset && appliedLimit === limit) return;
      appliedOffset = offset;
      appliedLimit = limit;

      if (collapses) {
        const progress = limit > 0 ? offset / limit : 0;
        bar.style.setProperty("--_app-bar-collapse", `${offset}px`);
        bar.style.setProperty(
          "--_app-bar-expanded-opacity",
          String(1 - progress),
        );
        // The compact headline enters late, once the large headline has receded.
        bar.style.setProperty(
          "--_app-bar-compact-opacity",
          String(Math.max(0, 2 * progress - 1)),
        );
      }
      if (hides) {
        bar.toggleAttribute("data-app-bar-shifted", offset > 0);
        bar.style.setProperty("--_app-bar-shift", `${offset}px`);
      }
    };

    const schedule = () => {
      if (!request) request = window.requestAnimationFrame(update);
    };

    const observed = collapses ? expanded : hides ? frame : null;
    const observer =
      observed &&
      new ResizeObserver(() => {
        const size = observed.offsetHeight;
        // Preserve a fully collapsed bar when its intrinsic height changes.
        if (limit > 0 && offset === limit) offset = size;
        limit = size;
        schedule();
      });
    if (observed && observer) observer.observe(observed);

    update();
    target.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", schedule);

    return () => {
      target.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", schedule);
      observer?.disconnect();
      window.cancelAnimationFrame(request);
      bar.removeAttribute("data-app-bar-overlap");
      bar.removeAttribute("data-app-bar-shifted");
      for (const property of [
        "--_app-bar-collapse",
        "--_app-bar-expanded-opacity",
        "--_app-bar-compact-opacity",
        "--_app-bar-shift",
      ]) {
        bar.style.removeProperty(property);
      }
    };
  }, [behavior, scrollContainer]);

  return <span ref={marker} hidden />;
};

export default AppBarScroll;
