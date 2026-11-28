"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";

export const useLogic = () => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reopening = useRef(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [locale, setLocale] = useState<{ dir?: "ltr" | "rtl"; lang?: string }>(
    {},
  );

  useEffect(() => setReady(true), []);

  useLayoutEffect(() => {
    if (!open || !reopening.current) return;
    reopening.current = false;
    // During an exit animation, reopening skips the menu's mount autofocus.
    const menu = menuRef.current;
    const firstItem = triggerRef.current?.matches(":focus-visible")
      ? menu?.querySelector<HTMLElement>('[role="menuitem"]')
      : undefined;
    (firstItem ?? menu)?.focus({ preventScroll: true });
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    const button = triggerRef.current;
    if (button && nextOpen) {
      reopening.current = menuRef.current !== null;
      const direction =
        button.ownerDocument.defaultView?.getComputedStyle(button).direction;
      setLocale({
        dir: direction === "rtl" ? "rtl" : "ltr",
        lang: button.closest("[lang]")?.getAttribute("lang") ?? undefined,
      });
    } else if (
      button &&
      menuRef.current?.contains(button.ownerDocument.activeElement)
    ) {
      button.focus({ preventScroll: true });
    }
    setOpen(nextOpen);
  };

  const handleMenuKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Tab") return;
    // Let the browser advance from the trigger in normal document order.
    event.stopPropagation();
    handleOpenChange(false);
  };

  const handleMenuClick = (event: MouseEvent) => {
    // Routers prevent native navigation, which can also cancel Radix's select event.
    if (event.defaultPrevented) handleOpenChange(false);
  };

  return {
    triggerRef,
    menuRef,
    ready,
    open,
    locale,
    handleOpenChange,
    handleMenuKeyDown,
    handleMenuClick,
  };
};
