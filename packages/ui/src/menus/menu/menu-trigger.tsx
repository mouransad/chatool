"use client";

import { DropdownMenu } from "radix-ui";
import { cn } from "@chatool/utils";

import { mergeRefs, useMenuRoot } from "./menu-context";
import { type MenuTriggerProps } from "./menu.types";
import { MENU_TRIGGER_OPEN } from "./menu.variants";

/**
 * Opens the `Menu` (click, Enter, Space, ↓). A `<button>` by default — pass
 * `asChild` to make your `Button` / `IconButton` / chip the trigger; it gets
 * `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. MD3: while the
 * menu is open the trigger keeps a **pressed** state layer
 * (`data-state="open"`). Give an icon-only trigger an `aria-label`.
 */
const MenuTrigger = ({ ref, className, ...props }: MenuTriggerProps) => {
  const root = useMenuRoot("MenuTrigger");
  return (
    <DropdownMenu.Trigger
      ref={mergeRefs(ref, root.triggerRef)}
      data-slot="menu-trigger"
      className={cn(MENU_TRIGGER_OPEN, className)}
      {...props}
    />
  );
};

export default MenuTrigger;
