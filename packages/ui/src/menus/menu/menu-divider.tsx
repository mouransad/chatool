"use client";

import { cn } from "@chatool/utils";

import { primitives, useMenuRoot } from "./menu-context";
import { type MenuDividerProps } from "./menu.types";
import { menuDividerVariants } from "./menu.variants";

/**
 * A **divider** between menu items (`role="separator"`): 1dp
 * `outline-variant`, inset 12dp, 2dp above and below. MD3: "use a divider to
 * separate menu items" on the web and in scrollable menus (a grouped layout's
 * gaps don't scroll). Never focusable.
 */
const MenuDivider = ({ className, ...props }: MenuDividerProps) => {
  const root = useMenuRoot("MenuDivider");
  const P = primitives(root.kind);
  return (
    <P.Separator
      data-slot="menu-divider"
      className={cn(menuDividerVariants(), className)}
      {...props}
    />
  );
};

export default MenuDivider;
