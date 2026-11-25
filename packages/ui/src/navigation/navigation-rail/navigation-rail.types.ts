import type * as React from "react";

import { type FabColor } from "../../buttons/fab/fab.types";
import { type NavigationResponsive } from "../config";
import { type NavigationItemProps } from "../navigation-item.types";

export type { NavigationItemBadge } from "../navigation-item.types";
export type { NavigationResponsive, NavigationWindowClass } from "../config";

/**
 * Vertical placement of the destinations (Compose `Arrangement.Vertical`).
 * The header (menu + FAB) always stays at the top. MD3: "On tablets, use
 * center alignment to make it easier to reach items."
 */
export type NavigationRailArrangement = "top" | "center" | "bottom";

/**
 * The container fill. MD3: the rail sits on `surface`; "the container fill can
 * be turned off so the nav rail appears directly on the surface" (keep 3:1
 * contrast for the items). A modal rail always uses its own modal color while
 * expanded.
 */
export type NavigationRailColor =
  | "surface"
  | "surface-container"
  | "transparent";

/**
 * The expanded active indicator: `hug` (MD3 default — it "hugs the label
 * text") or `fill` (spans the rail, "to more closely resemble the baseline
 * navigation drawer"). The touch target always spans the full width.
 */
export type NavigationRailIndicator = "hug" | "fill";

export interface NavigationRailProps extends Omit<
  React.ComponentProps<"nav">,
  "color"
> {
  /**
   * Whether the rail is expanded (controlled). MD3: a collapsed rail (96dp,
   * 3–7 destinations) "can easily transform" into an expanded one (220–360dp,
   * room for secondary destinations), usually from the menu button.
   */
  expanded?: boolean;
  /** Initial expansion when uncontrolled. Default `false`. */
  defaultExpanded?: boolean;
  /** Called with the requested expansion (menu button, Escape, scrim, …). */
  onExpandedChange?: (expanded: boolean) => void;
  /**
   * Expand **over** the content instead of beside it — MD3's modal expanded
   * rail: a scrim, the `surface-container` color, large corners and level 2
   * elevation, Escape / scrim press to close, focus kept inside, page scroll
   * locked. It collapses back into the in-place rail. Accepts per-window-class
   * values, e.g. `{ compact: true, expanded: false }` (modal on smaller
   * windows, standard beside the content on larger ones). Default `false`.
   */
  modal?: NavigationResponsive<boolean>;
  /**
   * Modal only: hide the rail entirely while collapsed — it slides in from
   * the leading edge when expanded (MD3's "hide when collapsed", for immersive
   * layouts or compact windows). Open it from your own menu button through
   * `expanded` / `onExpandedChange`. Default `false`.
   */
  hideOnCollapse?: boolean;
  /**
   * Modal only: collapse after a destination is chosen. Default `true`.
   */
  collapseOnSelect?: boolean;
  /**
   * The top-aligned header: usually a `NavigationRailMenuButton` and / or a
   * `NavigationRailFab`, or a logo (MD3: "avoid using logos that could be
   * mistaken as buttons").
   */
  header?: React.ReactNode;
  /** Destination placement below the header. Default `top`. */
  arrangement?: NavigationRailArrangement;
  /**
   * Width while expanded: `"auto"` (default) fits the widest destination
   * within MD3's 220–360dp; a number is px; a string is any CSS length.
   */
  expandedWidth?: "auto" | number | string;
  /**
   * Show the labels under the icons while collapsed. MD3 asks for labels on
   * every destination; `false` gives the icon-only collapsed rail (56 × 56dp
   * indicators), keeping each label as the accessible name. Default `true`.
   */
  collapsedLabels?: boolean;
  /** Expanded active indicator: `hug` (default) or `fill`. */
  indicator?: NavigationRailIndicator;
  /** Container fill. Default `surface`. */
  color?: NavigationRailColor;
  /**
   * A 1dp `outline-variant` divider on the edge facing the content (MD3: "can
   * help separate the rail from app content"). Default `false`.
   */
  divider?: boolean;
  /**
   * Level 1 elevation (MD3: to distinguish the rail from content scrolling
   * horizontally underneath). Default `false`.
   */
  elevated?: boolean;
  /**
   * Classes for the rail's layout box — the element that takes space in your
   * layout (sizing, `sticky`, `h-dvh`, …). `className` styles the `<nav>`.
   */
  layoutClassName?: string;
  /**
   * Accessible name of the `<nav>` landmark. Default `"Main"` — rename it
   * when a page has several navigation landmarks.
   */
  "aria-label"?: string;
  /**
   * The destinations: `NavigationRailItem`s and `NavigationRailSection`s
   * (3–7 visible while collapsed, per MD3).
   */
  children?: React.ReactNode;
}

export type NavigationRailItemProps = NavigationItemProps;

export interface NavigationRailSectionProps extends Omit<
  React.ComponentProps<"li">,
  "children"
> {
  /**
   * The section header (MD3's expanded-rail "Section Header"), e.g.
   * "Labels". It names the group for assistive technology too.
   */
  label: React.ReactNode;
  /**
   * When the section's destinations show: `expanded` (default) — MD3:
   * "Once expanded, the rail can reveal secondary destinations" — or
   * `always` (only its header folds away while collapsed).
   */
  visibility?: "expanded" | "always";
  /** The section's `NavigationRailItem`s. */
  children?: React.ReactNode;
}

export interface NavigationRailFabProps extends Omit<
  React.ComponentProps<"button">,
  "color"
> {
  /** The FAB icon (a filled icon reads best). */
  icon: React.ReactNode;
  /**
   * The extended FAB label, shown while the rail is expanded (MD3: "the FAB
   * should transition into an extended FAB"). It stays the accessible name
   * while collapsed. Without it, give the FAB an `aria-label`.
   */
  label?: React.ReactNode;
  /** FAB color style. Default `primary-container`. */
  color?: FabColor;
  /** Render onto a single child element (e.g. a router `<Link>`). */
  asChild?: boolean;
  /** With `asChild`, the element to render as. */
  children?: React.ReactNode;
}

export interface NavigationRailMenuButtonProps extends Omit<
  React.ComponentProps<"button">,
  "children"
> {
  /**
   * Accessible name + tooltip while collapsed. Default `"Expand navigation"`.
   */
  expandLabel?: string;
  /**
   * Accessible name + tooltip while expanded. Default `"Collapse
   * navigation"`.
   */
  collapseLabel?: string;
  /** Show the label as a plain tooltip on hover / focus. Default `true`. */
  tooltip?: boolean;
  /** Icon while collapsed. Default: Material Symbols `menu`. */
  icon?: React.ReactNode;
  /**
   * Icon while expanded — MD3: "the menu icon should change to represent that
   * it can be collapsed". Default: Material Symbols `menu_open`.
   */
  expandedIcon?: React.ReactNode;
}
