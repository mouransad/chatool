"use client";

import { useMemo, useRef } from "react";
import { DropdownMenu } from "radix-ui";

import { MenuRootContext, type MenuRootContextValue } from "./menu-context";
import { type MenuProps } from "./menu.types";
import { useControllableState } from "./use-controllable-state";

/**
 * MD3 Expressive **menu** — "a list of choices on a temporary surface" opened
 * from a button, icon button, text field or chip. The root of the composable
 * parts, on Radix `DropdownMenu` (WAI-ARIA APG menu button + menu: focus
 * moves into the menu, ↑↓ move and wrap, Home / End, letters jump
 * (typeahead), → / ← open / close submenus, Enter / Space choose, Escape and
 * an outside press close, focus returns to the trigger).
 *
 * ```tsx
 * <Menu>
 *   <MenuTrigger asChild>
 *     <IconButton aria-label="More options"><MoreVert /></IconButton>
 *   </MenuTrigger>
 *   <MenuContent>
 *     <MenuItem leadingIcon={<Edit />} trailingText="⌘E">Edit</MenuItem>
 *     <MenuItem leadingIcon={<ContentCopy />}>Duplicate</MenuItem>
 *     <MenuDivider />
 *     <MenuItem disabled>Archive</MenuItem>
 *   </MenuContent>
 * </Menu>
 * ```
 *
 * Open state is controlled (`open` + `onOpenChange`) or not (`defaultOpen`).
 * For a right-click menu use `ContextMenu` — the same parts work in both.
 */
const Menu = ({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  modal = true,
  dir,
  focusableWhenDisabled = true,
  instant = false,
}: MenuProps) => {
  const [isOpen, setOpen] = useControllableState(
    open,
    defaultOpen,
    onOpenChange,
  );
  const triggerRef = useRef<HTMLElement | null>(null);

  const value = useMemo<MenuRootContextValue>(
    () => ({
      kind: "dropdown",
      open: isOpen,
      focusableWhenDisabled,
      instant,
      triggerRef,
    }),
    [isOpen, focusableWhenDisabled, instant],
  );

  return (
    <MenuRootContext value={value}>
      <DropdownMenu.Root
        open={isOpen}
        onOpenChange={setOpen}
        modal={modal}
        dir={dir}
      >
        {children}
      </DropdownMenu.Root>
    </MenuRootContext>
  );
};

export default Menu;
