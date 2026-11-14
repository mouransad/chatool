"use client";

import type * as React from "react";
import { cn } from "@chatool/utils";

import { primitives, textOf } from "./menu-context";
import MenuCheckIcon from "./menu-check-icon";
import MenuItemLayout from "./menu-item-layout";
import { leadingKindOf, selectedIconOf } from "./menu-item-slots";
import {
  type MenuCheckboxItemProps,
  type MenuCheckedState,
} from "./menu.types";
import { menuItemVariants } from "./menu.variants";
import { useControllableState } from "./use-controllable-state";
import { useItem } from "./use-item";

const stateOf = (checked: MenuCheckedState) => {
  if (checked === "indeterminate") return "indeterminate";
  return checked ? "checked" : "unchecked";
};

/**
 * A **multi-select** menu item (`role="menuitemcheckbox"`, Compose's
 * `CheckableDropdownMenuItem`). Choosing it toggles `checked` (controlled or
 * `defaultChecked`) and — MD3: multi-select menus "stay open until the person
 * dismisses the menu" — keeps the menu open (`closeOnSelect`).
 *
 * Checked = the selected state: tertiary container, 12dp corners, and a check
 * that expands into the leading slot (a dash for `"indeterminate"`, read as
 * `aria-checked="mixed"`). With a `leadingIcon` the icon stays (or swaps for
 * `selectedLeadingIcon`); `selectedLeadingIcon={false}` hides the indicator.
 */
const MenuCheckboxItem = ({
  ref,
  className,
  children,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  onClick,
  onSelect,
  closeOnSelect = false,
  textValue,
  leadingIcon,
  selectedLeadingIcon,
  supportingText,
  trailingIcon,
  trailingText,
  badge,
  inset,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: MenuCheckboxItemProps) => {
  const { kind, soft, labelId, supportingTextId, itemProps } = useItem(
    "MenuCheckboxItem",
    {
      disabled,
      supportingText,
      onClick,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
    },
  );
  const P = primitives(kind);
  const [state, setState] = useControllableState<MenuCheckedState>(
    checked,
    defaultChecked,
  );

  const selectedIcon = selectedIconOf(
    { leadingIcon, selectedLeadingIcon },
    <MenuCheckIcon kind={state === "indeterminate" ? "dash" : "check"} />,
  );
  const leading = leadingKindOf(leadingIcon, selectedIcon, inset);

  return (
    <P.Item
      ref={ref}
      data-slot="menu-checkbox-item"
      data-leading={leading}
      data-state={stateOf(state)}
      role="menuitemcheckbox"
      aria-checked={state === "indeterminate" ? "mixed" : state}
      textValue={textValue ?? textOf(children)}
      aria-label={ariaLabel}
      className={cn(menuItemVariants(), className)}
      {...props}
      {...itemProps}
      onSelect={(event) => {
        if (soft) {
          event.preventDefault();
          return;
        }
        onSelect?.(event);
        const next = state === "indeterminate" ? true : !state;
        setState(next);
        onCheckedChange?.(next);
        if (!closeOnSelect) event.preventDefault();
      }}
    >
      <MenuItemLayout
        labelId={labelId}
        supportingTextId={supportingTextId}
        leading={leading}
        leadingIcon={leadingIcon}
        selectedIcon={selectedIcon}
        supportingText={supportingText}
        trailingIcon={trailingIcon}
        trailingText={trailingText}
        badge={badge}
      >
        {children as React.ReactNode}
      </MenuItemLayout>
    </P.Item>
  );
};

export default MenuCheckboxItem;
