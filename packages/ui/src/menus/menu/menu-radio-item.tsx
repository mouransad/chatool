"use client";

import type * as React from "react";
import { cn } from "@chatool/utils";

import { primitives, textOf, useMenuRadio } from "./menu-context";
import MenuCheckIcon from "./menu-check-icon";
import MenuItemLayout from "./menu-item-layout";
import { leadingKindOf, selectedIconOf } from "./menu-item-slots";
import { type MenuRadioItemProps } from "./menu.types";
import { menuItemVariants } from "./menu.variants";
import { useItem } from "./use-item";

/**
 * A **single-select** menu item (`role="menuitemradio"`, Compose's
 * `SelectableDropdownMenuItem`) inside a `MenuRadioGroup`. Choosing it selects
 * its `value` (the previous one is unselected) and closes the menu
 * (`closeOnSelect`).
 *
 * Selected = tertiary container, 12dp corners, and a check that expands into
 * the leading slot (or the `leadingIcon` stays / swaps for
 * `selectedLeadingIcon`; `selectedLeadingIcon={false}` hides the indicator).
 */
const MenuRadioItem = ({
  ref,
  className,
  children,
  value,
  disabled,
  onClick,
  onSelect,
  closeOnSelect = true,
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
}: MenuRadioItemProps) => {
  const group = useMenuRadio("MenuRadioItem");
  const { kind, soft, labelId, supportingTextId, itemProps } = useItem(
    "MenuRadioItem",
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
  const checked = group.value === value;

  const selectedIcon = selectedIconOf(
    { leadingIcon, selectedLeadingIcon },
    <MenuCheckIcon />,
  );
  const leading = leadingKindOf(leadingIcon, selectedIcon, inset);

  return (
    <P.Item
      ref={ref}
      data-slot="menu-radio-item"
      data-leading={leading}
      data-state={checked ? "checked" : "unchecked"}
      role="menuitemradio"
      aria-checked={checked}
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
        group.select(value);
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

export default MenuRadioItem;
