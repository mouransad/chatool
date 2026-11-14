"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { ContextMenu as RadixContextMenu } from "radix-ui";

import { MenuRootContext, type MenuRootContextValue } from "./menu-context";
import { type ContextMenuProps } from "./menu.types";

/**
 * MD3 **context menu** — "a list of additional actions … a secondary click,
 * like a right-click on a mouse or a two-finger tap on a trackpad, opens a
 * context menu" (and a long press on touch). Opens at the pointer, on Radix
 * `ContextMenu`, with the same parts and look as `Menu`:
 *
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger asChild><Card>…</Card></ContextMenuTrigger>
 *   <MenuContent>
 *     <MenuItem>Open</MenuItem>
 *     <MenuItem>Rename</MenuItem>
 *   </MenuContent>
 * </ContextMenu>
 * ```
 */
const ContextMenu = ({
  children,
  onOpenChange,
  modal = true,
  dir,
  focusableWhenDisabled = true,
  instant = false,
}: ContextMenuProps) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleOpenChange = useCallback(
    (next: boolean) => {
      setOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );

  const value = useMemo<MenuRootContextValue>(
    () => ({
      kind: "context",
      open,
      focusableWhenDisabled,
      instant,
      triggerRef,
    }),
    [open, focusableWhenDisabled, instant],
  );

  return (
    <MenuRootContext value={value}>
      <RadixContextMenu.Root
        onOpenChange={handleOpenChange}
        modal={modal}
        dir={dir}
      >
        {children}
      </RadixContextMenu.Root>
    </MenuRootContext>
  );
};

export default ContextMenu;
