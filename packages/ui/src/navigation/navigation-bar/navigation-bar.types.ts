import type * as React from "react";

import { type NavigationResponsive } from "../config";
import { type NavigationItemProps } from "../navigation-item.types";

export type { NavigationItemBadge } from "../navigation-item.types";
export type { NavigationResponsive, NavigationWindowClass } from "../config";

/**
 * MD3 navigation item layouts: `vertical` (label below the icon — compact
 * windows, like phones) or `horizontal` (label beside the icon, inside the
 * indicator — medium windows, like tablets).
 */
export type NavigationBarItemLayout = "vertical" | "horizontal";

/**
 * How items share the bar (Compose `ShortNavigationBarArrangement`):
 *
 * - `equal` — equal-width segments across the full width (compact);
 * - `centered` — items grouped in the middle with outer margins: 3 items use
 *   60% of the width, 4 → 70%, 5 → 80%, 6 → 90% (medium);
 * - `auto` — `equal` for vertical items, `centered` for horizontal ones.
 */
export type NavigationBarArrangement = "auto" | "equal" | "centered";

/**
 * Where the bar sits: `static` (in the flow — you place it), `fixed` (pinned
 * to the bottom of the viewport) or `sticky` (sticks to the bottom of its
 * scroll container).
 */
export type NavigationBarPosition = "static" | "fixed" | "sticky";

export interface NavigationBarProps extends React.ComponentProps<"nav"> {
  /**
   * Item layout, optionally per MD3 window class. Default
   * `{ compact: "vertical", medium: "horizontal" }` — MD3: "use vertical items
   * in compact windows … horizontal items in medium windows". Resolved by CSS
   * media queries, so it's Server-Component-safe with no hydration flash.
   */
  itemLayout?: NavigationResponsive<NavigationBarItemLayout>;
  /** Item arrangement (see {@link NavigationBarArrangement}). Default `auto`. */
  arrangement?: NavigationBarArrangement;
  /** Placement. Default `static`. */
  position?: NavigationBarPosition;
  /**
   * MD3: "Upon scroll, the navigation bar can appear or disappear" — slide it
   * away while the page scrolls down and back as soon as it scrolls up. It
   * never hides while focus is inside it, and stays put under reduced motion.
   * MD3 asks not to hide it while a screen reader is active; browsers can't
   * detect one, so offer a setting if your audience needs it.
   */
  hideOnScroll?: boolean;
  /**
   * With `hideOnScroll`: a CSS selector for the scroll container to watch
   * (default: the window).
   */
  scrollContainer?: string;
  /**
   * `false` slides the bar out of view and makes it `inert` — e.g. while the
   * on-screen keyboard or a full-screen flow temporarily covers it (MD3: it
   * "should not be permanently obstructed"). Default `true`.
   */
  visible?: boolean;
  /**
   * Pad the bottom by the device's safe area (`env(safe-area-inset-bottom)`,
   * needs `viewport-fit=cover`) so the items clear the home indicator, while
   * the container color still reaches the screen edge. Default `true`.
   */
  safeArea?: boolean;
  /**
   * Accessible name of the `<nav>` landmark. Default `"Main"` — rename it
   * when a page has several navigation landmarks.
   */
  "aria-label"?: string;
  /** The destinations — 3 to 5 `NavigationBarItem`s (MD3). */
  children?: React.ReactNode;
}

export type NavigationBarItemProps = NavigationItemProps;
