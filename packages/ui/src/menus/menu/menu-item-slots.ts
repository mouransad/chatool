import type * as React from "react";

import type { MenuItemSlots } from "./menu.types";

/**
 * How an item's leading slot behaves (the item's `data-leading`):
 *
 * - `icon` — always open: a leading icon (swapped for the selected icon when
 *   both exist) or an `inset` item, whose check appears in the reserved room;
 * - `check` — only a selected indicator: the slot **expands in** when the item
 *   becomes selected and collapses when it is not (Compose's
 *   `AnimatedVisibility(expandHorizontally + fadeIn)`);
 * - `none` — no leading slot at all.
 */
export type MenuLeadingKind = "icon" | "check" | "none";

/** The selected icon an item shows, or `null` for none. */
export const selectedIconOf = (
  slots: Pick<MenuItemSlots, "leadingIcon" | "selectedLeadingIcon">,
  fallback: React.ReactNode,
): React.ReactNode =>
  slots.selectedLeadingIcon === false
    ? null
    : (slots.selectedLeadingIcon ?? (slots.leadingIcon ? null : fallback));

/** Resolves {@link MenuLeadingKind} from an item's slots. */
export const leadingKindOf = (
  leadingIcon: React.ReactNode,
  selectedIcon: React.ReactNode,
  inset: boolean | undefined,
): MenuLeadingKind => {
  if (isRenderable(leadingIcon) || inset) return "icon";
  return isRenderable(selectedIcon) ? "check" : "none";
};

/** `true` for content React would actually render. */
export const isRenderable = (node: React.ReactNode) =>
  node !== undefined && node !== null && node !== false && node !== "";
