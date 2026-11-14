"use client";

import { cn } from "@chatool/utils";

import { primitives, useMenuRoot } from "./menu-context";
import { type MenuLabelProps } from "./menu.types";
import { menuLabelVariants } from "./menu.variants";

/**
 * A **group label** (MD3 "label text"): 32dp high, label-large in
 * `on-surface-variant`, lined up with the item text. Not focusable. Prefer
 * `MenuGroup label` / `MenuRadioGroup label`, which also name the group.
 */
const MenuLabel = ({ className, ...props }: MenuLabelProps) => {
  const root = useMenuRoot("MenuLabel");
  const P = primitives(root.kind);
  return (
    <P.Label
      data-slot="menu-label"
      className={cn(menuLabelVariants(), className)}
      {...props}
    />
  );
};

export default MenuLabel;
