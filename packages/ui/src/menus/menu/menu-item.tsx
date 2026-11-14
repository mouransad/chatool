"use client";

import { cloneElement, isValidElement } from "react";
import type * as React from "react";
import { cn } from "@chatool/utils";

import { primitives, textOf } from "./menu-context";
import MenuItemLayout from "./menu-item-layout";
import { leadingKindOf, selectedIconOf } from "./menu-item-slots";
import { type MenuItemProps } from "./menu.types";
import { menuItemVariants } from "./menu.variants";
import { useItem } from "./use-item";

/**
 * An MD3 Expressive **menu item** — an action (`role="menuitem"`). Choosing it
 * (click, Enter, Space) calls `onSelect` and closes the menu (`closeOnSelect`).
 *
 * Anatomy: optional leading icon, label, supporting text, badge, trailing
 * text (a keyboard shortcut) and trailing icon. 44dp high, inset 4dp in its
 * menu, 4dp corners — 12dp on the outer corners of the first / last item and
 * all round when `selected` (tertiary container), morphing on the fast-
 * spatial spring.
 *
 * Render a link with `href`, or your router's link with `asChild`:
 * `<MenuItem asChild><Link href="/settings">Settings</Link></MenuItem>` (the
 * link's children become the label).
 */
const MenuItem = ({
  ref,
  className,
  children,
  asChild = false,
  href,
  target,
  rel,
  disabled,
  onClick,
  onSelect,
  closeOnSelect = true,
  selected,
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
}: MenuItemProps) => {
  const { kind, soft, labelId, supportingTextId, itemProps } = useItem(
    "MenuItem",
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

  const child = asChild && isValidElement(children) ? children : null;
  const label = child
    ? (child.props as { children?: React.ReactNode }).children
    : children;
  // A plain item shows a selected icon only when one is given.
  const selectedIcon = selectedIconOf(
    { leadingIcon, selectedLeadingIcon },
    null,
  );

  const layout = (
    <MenuItemLayout
      labelId={labelId}
      supportingTextId={supportingTextId}
      leading={leadingKindOf(leadingIcon, selectedIcon, inset)}
      leadingIcon={leadingIcon}
      selectedIcon={selectedIcon}
      supportingText={supportingText}
      trailingIcon={trailingIcon}
      trailingText={trailingText}
      badge={badge}
    >
      {label}
    </MenuItemLayout>
  );

  let body: React.ReactNode = layout;
  if (child) {
    body = cloneElement(child, undefined, layout);
  } else if (href !== undefined) {
    body = (
      <a href={href} target={target} rel={rel}>
        {layout}
      </a>
    );
  }

  return (
    <P.Item
      ref={ref}
      data-slot="menu-item"
      data-selected={selected ? "true" : undefined}
      data-leading={leadingKindOf(leadingIcon, selectedIcon, inset)}
      textValue={textValue ?? textOf(label)}
      asChild={child !== null || href !== undefined}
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
        if (!closeOnSelect) event.preventDefault();
      }}
    >
      {body}
    </P.Item>
  );
};

export default MenuItem;
