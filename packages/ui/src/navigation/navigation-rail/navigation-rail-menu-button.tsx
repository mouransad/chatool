"use client";

import { useContext } from "react";
import type * as React from "react";
import { cn } from "@chatool/utils";

import IconButton from "../../buttons/icon-button/icon-button";
import Tooltip from "../../overlays/tooltip/tooltip";
import NavigationRailContext from "./navigation-rail-context";
import { type NavigationRailMenuButtonProps } from "./navigation-rail.types";

/*
 * Everything lives in this one module (classes, glyphs): the island must be a
 * single-module entry that shares nothing with the server entry, or the
 * bundler hoists it into a hashed, directive-less chunk.
 *
 * Classes live here, not in `navigation-rail.variants.ts`: this island must
 * not share a module with the server entry (the bundler would hoist both into
 * one chunk and lose the `"use client"` boundary).
 */

/**
 * A 48dp row with the 40dp standard icon button whose 24dp icon sits on the
 * same 36dp line as the destinations' icons, collapsed or expanded.
 */
const ROW =
  "flex h-12 items-center ps-[calc((var(--_nr-cw,6rem)_-_2.5rem)_/_2)]";
const BUTTON = "[&_svg]:size-6";
/** The two glyphs crossfade (and turn a little) as the rail changes state. */
const GLYPH =
  "col-start-1 row-start-1 flex [transition:opacity_var(--_nv-ed,212ms)_var(--_nv-effects,ease),rotate_var(--_nv-sd,412ms)_var(--_nv-spatial,ease)]";

/** Material Symbols `menu` / `menu_open` (24dp optical size, weight 400). */
const MENU_PATH =
  "M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z";
const MENU_OPEN_PATH =
  "M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z";

/**
 * The rail's **menu button** — MD3: "The menu button can transition between
 * the collapsed and expanded navigation rails … When the navigation rail is
 * expanded, the menu icon should change to represent that it can be
 * collapsed." Put it in the rail's `header`.
 *
 * A standard icon button with `aria-expanded` + `aria-controls` (the rail),
 * named by `expandLabel` / `collapseLabel` (also its plain tooltip, as Compose's
 * sample does). `menu` and `menu_open` crossfade as the rail toggles.
 *
 * A client component (it toggles the rail through context). Your `onClick`
 * runs first; call `event.preventDefault()` to stop the toggle.
 */
const NavigationRailMenuButton = ({
  expandLabel = "Expand navigation",
  collapseLabel = "Collapse navigation",
  tooltip = true,
  icon,
  expandedIcon,
  className,
  onClick,
  ...props
}: NavigationRailMenuButtonProps) => {
  const rail = useContext(NavigationRailContext);
  const expanded = rail?.expanded ?? false;
  const label = expanded ? collapseLabel : expandLabel;

  const button = (
    <IconButton
      data-slot="nav-rail-menu-button"
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={rail?.navId}
      className={cn(BUTTON, className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) rail?.toggle();
      }}
      {...props}
    >
      <span className="grid">
        <span
          className={cn(
            GLYPH,
            expanded ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
          )}
        >
          {icon ?? (
            <svg
              viewBox="0 -960 960 960"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d={MENU_PATH} />
            </svg>
          )}
        </span>
        <span
          className={cn(
            GLYPH,
            expanded ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
            // `menu_open` points toward the collapse direction: mirror it in
            // RTL (Compose's `Icons.AutoMirrored.Filled.MenuOpen`).
            expandedIcon == null && "rtl:-scale-x-100",
          )}
        >
          {expandedIcon ?? (
            <svg
              viewBox="0 -960 960 960"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d={MENU_OPEN_PATH} />
            </svg>
          )}
        </span>
      </span>
    </IconButton>
  );

  return (
    <div data-slot="nav-rail-menu" className={ROW}>
      {tooltip ? <Tooltip content={label}>{button}</Tooltip> : button}
    </div>
  );
};

export default NavigationRailMenuButton;
