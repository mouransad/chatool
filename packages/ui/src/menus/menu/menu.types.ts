import type * as React from "react";
import type { ContextMenu, DropdownMenu } from "radix-ui";

import type { MenuDensity, MenuLayout, MenuVariant } from "../config";

export type { MenuDensity, MenuLayout, MenuVariant } from "../config";

/** A checkbox item's state: `"indeterminate"` reads as `aria-checked="mixed"`. */
export type MenuCheckedState = boolean | "indeterminate";

/** Behavior shared by both roots (`Menu`, `ContextMenu`). */
interface MenuRootBaseProps {
  children?: React.ReactNode;
  /**
   * Modal (default `true`): outside content is inert to pointers and hidden
   * from assistive technology while the menu is open, and page scroll is
   * locked. `false` lets the page stay interactive (a toolbar menu).
   */
  modal?: boolean;
  /** Reading direction (submenus open to the inline end). Default: inherited. */
  dir?: "ltr" | "rtl";
  /**
   * MD3: "disabled menu items can receive focus but aren't selectable".
   * `true` (default) keeps disabled items in the arrow-key order (announced
   * as dimmed, `aria-disabled`); `false` skips them (Radix's default).
   */
  focusableWhenDisabled?: boolean;
  /**
   * "Desktop menus can open instantly": skip the open / close motion of this
   * menu and its submenus. Reduced-motion users already get a plain fade.
   */
  instant?: boolean;
}

export interface MenuProps extends MenuRootBaseProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. Default `false`. */
  defaultOpen?: boolean;
  /** Called when the menu asks to open or close. */
  onOpenChange?: (open: boolean) => void;
}

export interface ContextMenuProps extends MenuRootBaseProps {
  /** Called when the context menu opens (secondary click / long press) or closes. */
  onOpenChange?: (open: boolean) => void;
}

/**
 * The element that opens the menu — a `<button>` by default; pass
 * `asChild` to use your own (`Button`, `IconButton`, a chip …). While the
 * menu is open it shows MD3's pressed state.
 */
export type MenuTriggerProps = React.ComponentProps<
  typeof DropdownMenu.Trigger
>;

/**
 * The region whose secondary click (right click, two-finger tap, long press)
 * opens a `ContextMenu` at the pointer. Renders a `<span>`; use `asChild` to
 * make your own element the region.
 */
export type ContextMenuTriggerProps = React.ComponentProps<
  typeof ContextMenu.Trigger
>;

/** Styling shared by `MenuContent` and `MenuSubContent`. */
interface MenuSurfaceProps {
  /**
   * MD3 color mapping. `standard` (surface-based, default) or `vibrant`
   * (tertiary-based — more prominent, "use sparingly"). A submenu inherits
   * its parent's unless set.
   */
  variant?: MenuVariant;
  /**
   * `standard` (default): one rounded surface; items may be separated with
   * `MenuDivider`. `grouped`: each direct `MenuGroup` is its own surface, 2dp
   * apart (MD3's "gap" — don't use it in a scrolling menu).
   */
  layout?: MenuLayout;
  /**
   * MD3 web density: `0` (default), `-1`, `-2`, `-3` — each step takes 4dp off
   * every item. A submenu inherits its parent's unless set.
   */
  density?: MenuDensity;
  /**
   * Where the popup is portalled. Default: the trigger's open `<dialog>`,
   * fullscreen element or shadow root, else `<body>`. The popup is promoted
   * to the browser's top layer either way.
   */
  container?: HTMLElement | null;
}

export interface MenuContentProps
  extends
    Omit<DropdownMenu.DropdownMenuContentProps, "forceMount" | "asChild">,
    MenuSurfaceProps {
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Be at least as wide as the trigger (a select-style menu under a text
   * field); items then stretch past the 280dp item maximum.
   */
  matchTriggerWidth?: boolean;
}

export interface MenuSubContentProps
  extends
    Omit<DropdownMenu.DropdownMenuSubContentProps, "forceMount" | "asChild">,
    MenuSurfaceProps {
  ref?: React.Ref<HTMLDivElement>;
}

/** The anatomy slots every item kind accepts. */
export interface MenuItemSlots {
  /** Leading icon (20dp, `on-surface-variant`). Decorative — mark it `aria-hidden`. */
  leadingIcon?: React.ReactNode;
  /**
   * Leading icon while selected / checked. Default for checkbox and radio
   * items: a check (a dash when indeterminate) that **expands in** when the
   * item has no `leadingIcon`, or nothing when it has one (the icon stays).
   * Pass an icon to swap icons on selection, or `false` for no indicator.
   */
  selectedLeadingIcon?: React.ReactNode | false;
  /** Supporting text under the label (body-small). */
  supportingText?: React.ReactNode;
  /** Trailing icon (20dp). */
  trailingIcon?: React.ReactNode;
  /** Trailing supporting text — typically a keyboard shortcut (`⌘C`). */
  trailingText?: React.ReactNode;
  /** A badge (e.g. `<Badge value="New" />`) before the trailing text / icon. */
  badge?: React.ReactNode;
  /**
   * Reserve the leading icon's room when the item has none, so its label lines
   * up with siblings that have icons.
   */
  inset?: boolean;
}

/** Item props shared by every selectable item kind. */
interface MenuItemBaseProps
  extends
    Omit<
      DropdownMenu.DropdownMenuItemProps,
      "onSelect" | "children" | "defaultChecked"
    >,
    MenuItemSlots {
  ref?: React.Ref<HTMLDivElement>;
  /** The label text (or, with `asChild`, the element to render — its children become the label). */
  children?: React.ReactNode;
  /**
   * Called when the item is chosen (click, Enter, Space). Call
   * `event.preventDefault()` to keep the menu open.
   */
  onSelect?: (event: Event) => void;
  /**
   * Text for typeahead (letters jump to the next item that starts with them).
   * Defaults to the label when it is a string.
   */
  textValue?: string;
}

export interface MenuItemProps extends MenuItemBaseProps {
  /** Close the whole menu after the item is chosen. Default `true`. */
  closeOnSelect?: boolean;
  /**
   * Show the item in MD3's selected state (tertiary container, 12dp corners) —
   * e.g. the current choice in a "Sort by" list of actions. Visual only: for a
   * real choice use `MenuRadioItem` / `MenuCheckboxItem`, which expose the
   * state to assistive technology.
   */
  selected?: boolean;
  /** Render the item as a link (`<a href>`). For a router link, use `asChild`. */
  href?: string;
  /** Link target (with `href`). */
  target?: React.HTMLAttributeAnchorTarget;
  /** Link relationship (with `href`). */
  rel?: string;
}

export interface MenuCheckboxItemProps extends MenuItemBaseProps {
  /** Controlled checked state (`"indeterminate"` = mixed). */
  checked?: MenuCheckedState;
  /** Initial checked state when uncontrolled. Default `false`. */
  defaultChecked?: MenuCheckedState;
  /** Called with the new state when the item is toggled. */
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Close the menu after toggling. Default `false` — MD3 multi-select menus
   * "stay open until the person dismisses the menu".
   */
  closeOnSelect?: boolean;
}

export interface MenuRadioGroupProps extends Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> {
  /** Controlled selected value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the newly selected value. */
  onValueChange?: (value: string) => void;
  /** A visible group label (`MenuLabel`) that also names the group. */
  label?: React.ReactNode;
  /** Render your own element (Radix `asChild`). */
  asChild?: boolean;
}

export interface MenuRadioItemProps extends MenuItemBaseProps {
  /** This item's value in its `MenuRadioGroup`. */
  value: string;
  /** Close the menu after choosing. Default `true` (single-select). */
  closeOnSelect?: boolean;
}

export interface MenuGroupProps extends React.ComponentProps<"div"> {
  /**
   * A visible group label (`MenuLabel`) at the top of the group that also names
   * it for assistive technology (`aria-labelledby`).
   */
  label?: React.ReactNode;
  /**
   * Color mapping for this group only (a grouped menu can mix a vibrant group
   * into a standard menu). Default: the menu's.
   */
  variant?: MenuVariant;
  /** Render your own element (Radix `asChild`). */
  asChild?: boolean;
}

export type MenuLabelProps = React.ComponentProps<typeof DropdownMenu.Label>;

export type MenuDividerProps = React.ComponentProps<
  typeof DropdownMenu.Separator
>;

export interface MenuSubProps {
  children?: React.ReactNode;
  /** Controlled open state of the submenu. */
  open?: boolean;
  /** Initial open state when uncontrolled. Default `false`. */
  defaultOpen?: boolean;
  /** Called when the submenu asks to open or close. */
  onOpenChange?: (open: boolean) => void;
}

export interface MenuSubTriggerProps
  extends
    Omit<DropdownMenu.DropdownMenuSubTriggerProps, "children">,
    Omit<MenuItemSlots, "selectedLeadingIcon" | "trailingIcon"> {
  ref?: React.Ref<HTMLDivElement>;
  /** The label text. */
  children?: React.ReactNode;
  /** Replace the trailing submenu arrow (Material Symbols `arrow_right`). */
  submenuIcon?: React.ReactNode;
  /** Text for typeahead. Defaults to the label when it is a string. */
  textValue?: string;
}
