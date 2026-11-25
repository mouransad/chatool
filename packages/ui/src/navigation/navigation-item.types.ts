import type * as React from "react";

import { type BadgeProps } from "../badges/badge/badge.types";

/**
 * A navigation item's badge:
 *
 * - `true` — MD3's **small** badge (a 6dp dot: "something new");
 * - a number / string — the **large** badge (`99`, `999+`, `New`); a zero
 *   count hides it (like `Badge`);
 * - an object — every `Badge` prop (`value`, `max`, `color`, `invisible`,
 *   `label`, …) for full control.
 *
 * MD3 places it on the icon's upper trailing corner in every layout. Its
 * spoken text ("3", or "New notification" for a dot — or the badge's
 * `label`) is appended to the item's accessible name, after the label.
 */
export type NavigationItemBadge =
  | boolean
  | number
  | string
  | Omit<BadgeProps, "children" | "asChild" | "anchorClassName">;

export interface NavigationItemProps extends Omit<
  React.ComponentPropsWithoutRef<"a">,
  "children" | "type"
> {
  /**
   * The destination's icon — MD3: an **outlined** icon for inactive
   * destinations. Decorative (the label names the item).
   */
  icon: React.ReactNode;
  /**
   * The icon shown while `selected` — MD3: the **filled** version of `icon`
   * ("if an icon doesn't have a filled version, apply semibold weight").
   * Material Symbols *font* icons also get their `FILL` axis animated.
   */
  selectedIcon?: React.ReactNode;
  /**
   * The label text — required by MD3 for every destination (1–2 words). It is
   * the item's accessible name; pass `aria-label` too when the visible text
   * is ambiguous (MD3: "Library" → "Music library").
   */
  label: React.ReactNode;
  /**
   * Whether this is the current destination. Shows the active indicator,
   * colors the icon / label, swaps in `selectedIcon`, and sets
   * `aria-current`. MD3: exactly one destination is active.
   */
  selected?: boolean;
  /** Badge on the icon (see {@link NavigationItemBadge}). */
  badge?: NavigationItemBadge;
  /**
   * Disables the item: not focusable, not clickable, 38% opacity. A link
   * loses its `href` and gets `aria-disabled`.
   */
  disabled?: boolean;
  /**
   * The `aria-current` value while `selected`. Default `"page"` — use
   * `"location"` / `"step"` / `true` when the items switch views inside a
   * page rather than pages.
   */
  current?: "page" | "step" | "location" | "date" | "time" | true;
  /**
   * Render a destination link: the item becomes an `<a href>`. Without
   * `href` (and without `asChild`) the item is a `<button type="button">`
   * for in-app view switching (handle `onClick`).
   */
  href?: string;
  /** For a `<button>` item: its type. Default `"button"`. */
  type?: "button" | "submit" | "reset";
  /**
   * Render the item onto its single child element — e.g. a router link
   * (`<Link href="/inbox" />`). The child supplies the element and
   * navigation; the item supplies the content and styling.
   */
  asChild?: boolean;
  /** With `asChild`, the element to render as (e.g. `<Link href="…" />`). */
  children?: React.ReactNode;
  /** Classes for the wrapping `<li>` (the item itself takes `className`). */
  wrapperClassName?: string;
  /** Ref to the interactive element (`<a>` / `<button>` / slotted child). */
  ref?: React.Ref<HTMLElement>;
}
