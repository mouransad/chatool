import { cva } from "class-variance-authority";

import { MOTION } from "../../overlays/config";
import {
  CONTENT,
  DENSITY,
  DIVIDER,
  GROUP,
  INSTANT,
  ITEM,
  ITEM_MOTION,
  LABEL,
  LAYOUT,
  MATCH_TRIGGER,
  POPUP,
  SEGMENTED_GROUP,
  VARIANT,
  type MenuDensity,
} from "../config";

export {
  LEADING as MENU_ITEM_LEADING,
  LEADING_ICON as MENU_ITEM_LEADING_ICON,
  LEADING_REST as MENU_ITEM_LEADING_REST,
  LEADING_SELECTED as MENU_ITEM_LEADING_SELECTED,
  LABEL_TEXT as MENU_ITEM_LABEL,
  RIPPLE as MENU_ITEM_RIPPLE,
  SUBMENU_ICON as MENU_SUBMENU_ICON,
  SUPPORTING_TEXT as MENU_ITEM_SUPPORTING_TEXT,
  TEXT as MENU_ITEM_TEXT,
  TRAILING as MENU_ITEM_TRAILING,
  TRAILING_TEXT as MENU_ITEM_TRAILING_TEXT,
  TRIGGER_OPEN as MENU_TRIGGER_OPEN,
} from "../config";

/**
 * The menu popup (`MenuContent` / `MenuSubContent`): the overlay family's
 * Expressive popup motion, the color mapping, the layout and the instant
 * switch. Density is a separate lookup (`menuDensity`).
 */
export const menuContentVariants = cva(
  [MOTION, ITEM_MOTION, CONTENT, POPUP].join(" "),
  {
    variants: {
      variant: VARIANT,
      layout: LAYOUT,
      matchTriggerWidth: { true: MATCH_TRIGGER, false: "" },
      instant: { true: INSTANT, false: "" },
    },
    defaultVariants: {
      variant: "standard",
      layout: "standard",
      matchTriggerWidth: false,
      instant: false,
    },
  },
);

/** The inherited density local for a density step. */
export const menuDensity = (density: MenuDensity = 0) => DENSITY[`${density}`];

/**
 * A `MenuGroup`: a plain column, or (a direct group of a grouped menu) its own
 * surface with Compose's leading / middle / trailing group corners. `variant`
 * re-maps the colors for this group only.
 */
export const menuGroupVariants = cva(GROUP, {
  variants: {
    variant: VARIANT,
    segmented: { true: SEGMENTED_GROUP, false: "" },
  },
  defaultVariants: { segmented: false },
});

/** Every item kind: action, checkbox, radio and submenu trigger. */
export const menuItemVariants = cva(ITEM);

/** The group label (`MenuLabel`). */
export const menuLabelVariants = cva(LABEL);

/** The divider (`MenuDivider`). */
export const menuDividerVariants = cva(DIVIDER);
