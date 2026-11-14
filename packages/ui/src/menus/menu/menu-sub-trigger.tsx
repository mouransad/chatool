"use client";

import { useLayoutEffect } from "react";
import type * as React from "react";
import { cn } from "@chatool/utils";

import { primitives, textOf, useMenuSub } from "./menu-context";
import MenuItemLayout from "./menu-item-layout";
import { leadingKindOf } from "./menu-item-slots";
import MenuSubmenuIcon from "./menu-submenu-icon";
import { type MenuSubTriggerProps } from "./menu.types";
import { MENU_SUBMENU_ICON, menuItemVariants } from "./menu.variants";
import { useItem } from "./use-item";

/**
 * The item that opens a `MenuSub` (`aria-haspopup="menu"`, `aria-expanded`):
 * a regular menu item with a trailing `arrow_right` (mirrored in right-to-
 * left). While its submenu is open it holds MD3's **active** state — the
 * hover state layer stays on.
 */
const MenuSubTrigger = ({
  ref,
  className,
  children,
  disabled,
  onClick,
  textValue,
  leadingIcon,
  supportingText,
  trailingText,
  badge,
  inset,
  submenuIcon,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: MenuSubTriggerProps) => {
  const sub = useMenuSub("MenuSubTrigger");
  const { kind, soft, labelId, supportingTextId, itemProps } = useItem(
    "MenuSubTrigger",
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

  const { setTriggerDisabled } = sub;
  useLayoutEffect(() => {
    setTriggerDisabled(soft);
  }, [setTriggerDisabled, soft]);

  const leading = leadingKindOf(leadingIcon, null, inset);

  return (
    <P.SubTrigger
      ref={ref}
      data-slot="menu-sub-trigger"
      data-leading={leading}
      textValue={textValue ?? textOf(children)}
      aria-label={ariaLabel}
      className={cn(menuItemVariants(), className)}
      {...props}
      {...itemProps}
    >
      <MenuItemLayout
        labelId={labelId}
        supportingTextId={supportingTextId}
        leading={leading}
        leadingIcon={leadingIcon}
        supportingText={supportingText}
        trailingText={trailingText}
        badge={badge}
        trailingIcon={
          submenuIcon ?? <MenuSubmenuIcon className={MENU_SUBMENU_ICON} />
        }
      >
        {children as React.ReactNode}
      </MenuItemLayout>
    </P.SubTrigger>
  );
};

export default MenuSubTrigger;
