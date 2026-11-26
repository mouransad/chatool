import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { MenuContentProps } from "../../menus/menu/menu.types";
import type { splitButtonVariants } from "./split-button.variants";

export type SplitButtonActionProps = Omit<
  React.ComponentProps<"button">,
  "children" | "role" | "aria-busy"
>;

export type SplitButtonTriggerProps = Omit<
  React.ComponentProps<"button">,
  | "children"
  | "role"
  | "type"
  | "id"
  | "aria-label"
  | "aria-labelledby"
  | "aria-expanded"
  | "aria-controls"
  | "aria-haspopup"
  | "aria-pressed"
>;

export type SplitButtonMenuProps = Omit<
  MenuContentProps,
  "children" | "id" | "role" | "inert"
>;

export interface SplitButtonProps
  extends
    Omit<React.ComponentProps<"div">, "dir" | "role" | "onClick">,
    VariantProps<typeof splitButtonVariants> {
  /** Decorative icon before the primary action label. */
  startIcon?: React.ReactNode;
  /** Localized name of the trailing button and, by default, its menu. */
  menuLabel: string;
  /** Related actions composed with the parts from `@chatool/ui/menu`. */
  menu: React.ReactNode;
  /** Native lead button props. Defaults to `type="button"`. */
  actionProps?: SplitButtonActionProps;
  /** Native trailing button props, including a ref and independent disabled state. */
  triggerProps?: SplitButtonTriggerProps;
  /** Popup customization, including alignment, portal container and menu layout. */
  menuProps?: SplitButtonMenuProps;
  /** Disable both segments. */
  disabled?: boolean;
  /** Show progress and disable the primary action while leaving the menu usable. */
  loading?: boolean;
  /** Replace the decorative spinner for the primary action. */
  loadingIndicator?: React.ReactNode;
  /** Controlled menu visibility. */
  open?: boolean;
  /** Initial menu visibility in uncontrolled mode. */
  defaultOpen?: boolean;
  /** Called when the menu requests a visibility change. */
  onOpenChange?: (open: boolean) => void;
  /** Reading direction. Defaults to the group's inherited direction. */
  dir?: "ltr" | "rtl";
}
