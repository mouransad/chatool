"use client";

import { useCallback, useMemo, useRef } from "react";

import {
  MenuSubContext,
  primitives,
  useMenuRoot,
  type MenuSubContextValue,
} from "./menu-context";
import { type MenuSubProps } from "./menu.types";
import { useControllableState } from "./use-controllable-state";

/**
 * A **submenu**: a `MenuSubTrigger` item that opens a `MenuSubContent` beside
 * it ("submenus should open next to the parent menu item without overlapping
 * it" — MD3; best on large screens). It opens on hover (after a short
 * delay, with a pointer grace area towards the submenu), click, Enter, Space
 * or → (← in right-to-left) and closes with ← / Escape. Open state is
 * controlled (`open` + `onOpenChange`) or not.
 */
const MenuSub = ({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
}: MenuSubProps) => {
  const root = useMenuRoot("MenuSub");
  const P = primitives(root.kind);
  const [isOpen, setOpen] = useControllableState(
    open,
    defaultOpen,
    onOpenChange,
  );

  // A focusable-disabled trigger isn't disabled for Radix (so it stays in the
  // arrow-key order); refusing to open here covers hover, click and keys.
  const triggerDisabled = useRef(false);
  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (next && triggerDisabled.current) return;
      setOpen(next);
    },
    [setOpen],
  );

  const value = useMemo<MenuSubContextValue>(
    () => ({
      open: isOpen,
      setTriggerDisabled: (disabled) => {
        triggerDisabled.current = disabled;
      },
    }),
    [isOpen],
  );

  return (
    <MenuSubContext value={value}>
      <P.Sub open={isOpen} onOpenChange={handleOpenChange}>
        {children}
      </P.Sub>
    </MenuSubContext>
  );
};

export default MenuSub;
