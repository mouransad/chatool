"use client";

import { useId, useMemo } from "react";
import { cn } from "@chatool/utils";

import {
  MenuRadioContext,
  primitives,
  useMenuRoot,
  type MenuRadioContextValue,
} from "./menu-context";
import MenuLabel from "./menu-label";
import { type MenuRadioGroupProps } from "./menu.types";
import { menuGroupVariants } from "./menu.variants";
import { useControllableState } from "./use-controllable-state";

/**
 * A **single-select** set of `MenuRadioItem`s (`role="group"`): one value at
 * a time — "when a new item is selected, the previously selected item is
 * automatically unselected" (MD3). Controlled (`value` + `onValueChange`) or
 * not (`defaultValue`). `label` adds a `MenuLabel` that names the group.
 */
const MenuRadioGroup = ({
  className,
  children,
  value,
  defaultValue,
  onValueChange,
  label,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: MenuRadioGroupProps) => {
  const root = useMenuRoot("MenuRadioGroup");
  const P = primitives(root.kind);
  const labelId = useId();
  const [selected, setSelected] = useControllableState<string | undefined>(
    value,
    defaultValue,
    onValueChange as ((value: string | undefined) => void) | undefined,
  );

  const context = useMemo<MenuRadioContextValue>(
    () => ({ value: selected, select: setSelected }),
    [selected, setSelected],
  );

  return (
    <P.Group
      data-slot="menu-radio-group"
      aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
      className={cn(menuGroupVariants(), className)}
      {...props}
    >
      {label ? <MenuLabel id={labelId}>{label}</MenuLabel> : null}
      <MenuRadioContext value={context}>{children}</MenuRadioContext>
    </P.Group>
  );
};

export default MenuRadioGroup;
