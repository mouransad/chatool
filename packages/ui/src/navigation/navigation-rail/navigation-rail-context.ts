"use client";

import { createContext, useContext } from "react";

/** What a `NavigationRail` shares with its menu button (and your own UI). */
export interface NavigationRailContextValue {
  /** Whether the rail is expanded (open). */
  expanded: boolean;
  /** Request an expansion change (goes through `onExpandedChange`). */
  setExpanded: (expanded: boolean) => void;
  /** Toggle the expansion. */
  toggle: () => void;
  /** Whether the rail currently expands modally (resolved per window class). */
  modal: boolean;
  /** The `<nav>`'s id, for `aria-controls`. */
  navId: string;
}

/**
 * The rail context. Its own internal `tsdown` entry (no public subpath), so the
 * `navigation-rail-root` and `navigation-rail-menu-button` islands import
 * **one** shared instance.
 */
const NavigationRailContext = createContext<NavigationRailContextValue | null>(
  null,
);

export default NavigationRailContext;

/**
 * The enclosing rail's state and controls — for a custom menu button, a
 * header that reacts to expansion, or closing a modal rail from inside it.
 * Returns `null` outside a `NavigationRail`. Client components only.
 */
export const useNavigationRail = (): NavigationRailContextValue | null =>
  useContext(NavigationRailContext);
