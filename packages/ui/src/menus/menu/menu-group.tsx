"use client";

import { use, useId, useMemo } from "react";
import { cn } from "@chatool/utils";

import {
  MenuSurfaceContext,
  primitives,
  useMenuRoot,
  type MenuSurfaceContextValue,
} from "./menu-context";
import MenuLabel from "./menu-label";
import { type MenuGroupProps } from "./menu.types";
import { menuGroupVariants } from "./menu.variants";

/**
 * A **group** of related items (`role="group"`). With `label` it starts with
 * a `MenuLabel` that also names it. In a `layout="grouped"` menu every direct
 * group is its own surface — 16dp outer / 8dp inner corners, 2dp apart
 * (Compose's `DropdownMenuGroup` + `MenuDefaults.groupShape`) — and may take
 * its own `variant`.
 */
const MenuGroup = ({
  className,
  children,
  label,
  variant,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: MenuGroupProps) => {
  const root = useMenuRoot("MenuGroup");
  const P = primitives(root.kind);
  const surface = use(MenuSurfaceContext);
  const labelId = useId();
  const segmented = surface?.layout === "grouped" && !surface.inGroup;

  const inner = useMemo<MenuSurfaceContextValue | null>(
    () =>
      surface
        ? { ...surface, variant: variant ?? surface.variant, inGroup: true }
        : null,
    [surface, variant],
  );

  return (
    <P.Group
      data-slot="menu-group"
      data-segmented={segmented || undefined}
      data-variant={variant}
      aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
      className={cn(menuGroupVariants({ variant, segmented }), className)}
      {...props}
    >
      {label ? <MenuLabel id={labelId}>{label}</MenuLabel> : null}
      <MenuSurfaceContext value={inner}>{children}</MenuSurfaceContext>
    </P.Group>
  );
};

export default MenuGroup;
