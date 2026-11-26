"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type * as React from "react";

import { mergeRefs } from "../../menus/menu/menu-context";
import { useControllableState } from "../../menus/menu/use-controllable-state";
import type {
  SplitButtonMenuProps,
  SplitButtonProps,
  SplitButtonTriggerProps,
} from "./split-button.types";

type LogicOptions = Pick<
  SplitButtonProps,
  "open" | "defaultOpen" | "onOpenChange" | "dir"
> & {
  disabled: boolean;
  triggerProps: SplitButtonTriggerProps;
  menuProps: SplitButtonMenuProps;
};

const itemSelector =
  ':is([role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]):not(:disabled)';

const focusItem = (node: HTMLElement, edge: "first" | "last") => {
  const items = [...node.querySelectorAll<HTMLElement>(itemSelector)];
  if (edge === "last") items.reverse();

  for (const item of items) {
    item.focus();
    if (item.ownerDocument.activeElement === item) return true;
  }
  return false;
};

const directionOf = (node: HTMLElement) =>
  getComputedStyle(node).direction === "rtl" ? "rtl" : "ltr";

export const useLogic = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  dir,
  disabled,
  triggerProps,
  menuProps,
}: LogicOptions) => {
  const [requestedOpen, setOpen] = useControllableState(
    controlledOpen,
    defaultOpen && !disabled,
    onOpenChange,
  );
  const [inheritedDir, setInheritedDir] = useState<"ltr" | "rtl" | undefined>(
    undefined,
  );
  const trigger = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const entry = useRef<"first" | "last" | undefined>(undefined);
  const leavingByTab = useRef(false);
  const exitingContent = useRef<HTMLDivElement | null>(null);
  const open = requestedOpen && !disabled;

  useEffect(() => {
    if (disabled && requestedOpen) setOpen(false);
  }, [disabled, requestedOpen, setOpen]);

  useLayoutEffect(() => {
    if (!dir && trigger.current) {
      setInheritedDir(directionOf(trigger.current));
    }
  }, [dir]);

  const managesCloseFocus = Boolean(menuProps.onCloseAutoFocus);
  useLayoutEffect(() => {
    const node = content.current;
    if (!open) {
      exitingContent.current = node;
      if (
        !managesCloseFocus &&
        node?.contains(node.ownerDocument.activeElement)
      ) {
        trigger.current?.focus({ preventScroll: true });
      }
      return;
    }

    if (node && node === exitingContent.current) {
      // The exit transition keeps the focus scope mounted. Restart focus
      // ourselves when reopening it before the transition finishes.
      leavingByTab.current = false;
      const edge = entry.current;
      entry.current = undefined;
      if (!edge || !focusItem(node, edge)) node.focus({ preventScroll: true });
    }
    exitingContent.current = null;
  }, [open, managesCloseFocus]);

  const onPointerDown: React.PointerEventHandler<HTMLButtonElement> = (
    event,
  ) => {
    triggerProps.onPointerDown?.(event);
    // Radix normally opens on pointerdown. Commit on native click so a touch
    // scroll or drag away can cancel activation and virtual clicks work too.
    if (event.button === 0 && !event.ctrlKey) event.preventDefault();
  };

  const onClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    triggerProps.onClick?.(event);
    if (event.defaultPrevented || event.ctrlKey || disabled) return;

    if (!dir) setInheritedDir(directionOf(event.currentTarget));
    entry.current = !open && event.detail === 0 ? "first" : undefined;
    setOpen(!open);
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (event) => {
    triggerProps.onKeyDown?.(event);
    if (event.defaultPrevented || disabled) return;

    if (!dir) setInheritedDir(directionOf(event.currentTarget));
    entry.current =
      !open && ["Enter", " ", "ArrowDown"].includes(event.key)
        ? "first"
        : undefined;
    // Radix handles Enter, Space and Down. Up opens on the last menu item.
    if (event.key === "ArrowUp" && !open) {
      event.preventDefault();
      entry.current = "last";
      setOpen(true);
    }
  };

  const onOpenAutoFocus = (event: Event) => {
    const edge = entry.current;
    entry.current = undefined;
    leavingByTab.current = false;
    if (edge && content.current && focusItem(content.current, edge)) {
      event.preventDefault();
    }
  };

  const onInteractOutside: NonNullable<
    SplitButtonMenuProps["onInteractOutside"]
  > = (event) => {
    menuProps.onInteractOutside?.(event);
    const target = event.target;
    // The trigger's click owns toggling. Dismissing on its pointerdown would
    // close the menu before the click, which would then open it again.
    if (target instanceof Node && trigger.current?.contains(target)) {
      event.preventDefault();
    }
  };

  const onKeyDownCapture: React.KeyboardEventHandler<HTMLDivElement> = (
    event,
  ) => {
    menuProps.onKeyDownCapture?.(event);
    if (event.defaultPrevented || event.key !== "Tab" || !open) return;

    // Radix consumes Tab within menus. Resume native sequential navigation
    // from the real trigger, including Shift+Tab and tab order outside a portal.
    event.stopPropagation();
    leavingByTab.current = true;
    trigger.current?.focus({ preventScroll: true });
    setOpen(false);
  };

  const onCloseAutoFocus: NonNullable<
    SplitButtonMenuProps["onCloseAutoFocus"]
  > = (event) => {
    menuProps.onCloseAutoFocus?.(event);
    if (leavingByTab.current) event.preventDefault();
    leavingByTab.current = false;
  };

  return {
    open,
    setOpen,
    dir: dir ?? inheritedDir,
    triggerBehavior: {
      ref: mergeRefs(trigger, triggerProps.ref),
      onPointerDown,
      onClick,
      onKeyDown,
    },
    menuBehavior: {
      ref: mergeRefs(content, menuProps.ref),
      onOpenAutoFocus,
      onInteractOutside,
      onKeyDownCapture,
      onCloseAutoFocus,
    },
  };
};
