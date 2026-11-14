"use client";

import type * as React from "react";
import { cn } from "@chatool/utils";

import Ripple from "../../buttons/ripple";
import { isRenderable, type MenuLeadingKind } from "./menu-item-slots";
import {
  MENU_ITEM_LABEL,
  MENU_ITEM_LEADING,
  MENU_ITEM_LEADING_ICON,
  MENU_ITEM_LEADING_REST,
  MENU_ITEM_LEADING_SELECTED,
  MENU_ITEM_RIPPLE,
  MENU_ITEM_SUPPORTING_TEXT,
  MENU_ITEM_TEXT,
  MENU_ITEM_TRAILING,
  MENU_ITEM_TRAILING_TEXT,
} from "./menu.variants";

interface MenuItemLayoutProps {
  /** The label. */
  children?: React.ReactNode;
  /** Ids for the item's `aria-labelledby` / `aria-describedby`. */
  labelId?: string;
  supportingTextId?: string;
  leading: MenuLeadingKind;
  leadingIcon?: React.ReactNode;
  /** Resolved selected icon (already defaulted), or `null`. */
  selectedIcon?: React.ReactNode;
  supportingText?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  trailingText?: React.ReactNode;
  badge?: React.ReactNode;
}

/**
 * The inside of every menu item kind (MD3 anatomy): press ripple, leading
 * slot, label over supporting text, then badge / trailing text / trailing
 * icon. Internal — the item parts render it inside their Radix element (or
 * inside the `asChild` element / link).
 *
 * MD3: "the accessibility label should be the same as the menu item text", so
 * the item is labelled by the label alone (`labelId`), described by its
 * supporting text, and the trailing shortcut text is hidden from assistive
 * technology (expose it with `aria-keyshortcuts` on the item).
 *
 * The leading slot stacks its icons in one grid cell: an item with both a
 * resting and a selected icon cross-fades between them; one with only a
 * selected indicator grows / shrinks the slot (`data-leading="check"`).
 */
const MenuItemLayout = ({
  children,
  labelId,
  supportingTextId,
  leading,
  leadingIcon,
  selectedIcon,
  supportingText,
  trailingIcon,
  trailingText,
  badge,
}: MenuItemLayoutProps) => {
  const hasRest = isRenderable(leadingIcon);
  const hasSelected = isRenderable(selectedIcon);
  const hasTrailing =
    isRenderable(badge) ||
    isRenderable(trailingText) ||
    isRenderable(trailingIcon);

  return (
    <>
      <Ripple className={MENU_ITEM_RIPPLE} />
      {leading !== "none" && (
        <span
          data-slot="menu-item-leading"
          aria-hidden
          className={MENU_ITEM_LEADING}
        >
          {hasRest && (
            <span
              data-slot="menu-item-icon"
              className={cn(
                MENU_ITEM_LEADING_ICON,
                hasSelected && MENU_ITEM_LEADING_REST,
              )}
            >
              {leadingIcon}
            </span>
          )}
          {hasSelected && (
            <span
              data-slot="menu-item-selected-icon"
              className={cn(MENU_ITEM_LEADING_ICON, MENU_ITEM_LEADING_SELECTED)}
            >
              {selectedIcon}
            </span>
          )}
        </span>
      )}
      <span data-slot="menu-item-text" className={MENU_ITEM_TEXT}>
        <span
          id={labelId}
          data-slot="menu-item-label"
          className={MENU_ITEM_LABEL}
        >
          {children}
        </span>
        {isRenderable(supportingText) && (
          <span
            id={supportingTextId}
            data-slot="menu-item-supporting-text"
            className={MENU_ITEM_SUPPORTING_TEXT}
          >
            {supportingText}
          </span>
        )}
      </span>
      {hasTrailing && (
        <span data-slot="menu-item-trailing" className={MENU_ITEM_TRAILING}>
          {isRenderable(badge) && badge}
          {isRenderable(trailingText) && (
            <span
              data-slot="menu-item-trailing-text"
              aria-hidden
              className={MENU_ITEM_TRAILING_TEXT}
            >
              {trailingText}
            </span>
          )}
          {isRenderable(trailingIcon) && (
            <span
              data-slot="menu-item-trailing-icon"
              aria-hidden
              className="flex items-center"
            >
              {trailingIcon}
            </span>
          )}
        </span>
      )}
    </>
  );
};

export default MenuItemLayout;
