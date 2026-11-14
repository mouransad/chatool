/*
 * Shared configuration for the `@chatool/ui` **menu** family — the Material 3
 * **Expressive** vertical menu, ported value-for-value from:
 *
 * - m3.material.io/components/menus (specs, guidelines, accessibility):
 *   vertical menus replace the baseline menu ("rounded corners, standard and
 *   vibrant color styles, more selection states, and submenu motion"); two
 *   color mappings (**standard** = surface-based, **vibrant** = tertiary-
 *   based, "use sparingly"); two layouts (**standard** and **grouped** — gaps
 *   between groups, never in scrollable menus); dividers; group labels;
 *   anatomy (leading icon, label, supporting text, trailing icon / text /
 *   badge); "shape morphing … as focus moves between submenus, the corners of
 *   the focused submenu become more rounded, while the unfocused submenu
 *   becomes less rounded"; selected items "change shape and color"; "disabled
 *   menu items can receive focus but aren't selectable"; "multi-select menus
 *   … stay open until the person dismisses the menu"; "when a menu is opened,
 *   the corresponding button … should remain the same visually, with the
 *   addition of a pressed state"; "desktop menus can open instantly"; "on web
 *   only, density levels control the spacing between elements" (0 … -3);
 *   menus scroll "with a persistent scrollbar".
 * - Compose `material3` `Menu.kt` / `MenuDefaults.kt` (the
 *   `@material3expressive` `DropdownMenuPopup`, `DropdownMenuGroup`,
 *   `DropdownMenuItem(shapes, selected …)`, `CheckableDropdownMenuItem`,
 *   `SelectableDropdownMenuItem`) and `tokens/SegmentedMenuTokens.kt`,
 *   `StandardMenuTokens.kt`, `VibrantMenuTokens.kt` (v24.1.2): 44dp items,
 *   20dp icons, label-large text; container `corner-large` (16dp) at
 *   elevation 2, `corner-small` (8dp) while inactive; group shapes 16 / 8 /
 *   8 → 16 (`leading` / `middle` / `trailing` group); item shapes
 *   `corner-extra-small` (4dp) with `corner-medium` (12dp) outer corners on
 *   the first / last item and 12dp all round when selected; 2dp group
 *   padding and 2dp segmented gap; 112–280dp wide; dividers inset 12dp; group
 *   labels 32dp high; open by scaling from 0.8 on the **fast spatial** spring
 *   while fading on **fast effects** (`ClosedScaleTarget`), item shape morph
 *   on fast spatial and colors on fast effects; the selected check expands
 *   in (`expandHorizontally` + `fadeIn`); icon ↔ text spacing 8dp, or 12dp
 *   for a precision pointer (`shouldUsePrecisionPointerComponentSizing`).
 * - Material Web `tokens/…/_md-comp-menus{,-standard,-vibrant}.scss`: the same
 *   numbers for the web (item height 44px, leading / trailing space 16px from
 *   the container, gap 2px, group padding 2px), body-small supporting text,
 *   label-large trailing supporting text, the `active` state layer (a sub-
 *   menu trigger whose submenu is open) at the hover opacity, and the full
 *   standard / vibrant color tables.
 * - The spec art (pixel-sampled): every item is inset **4dp on all sides** —
 *   4dp from the container edge and 2dp above + below each item, so items sit
 *   on a 48dp pitch (the touch target) with a 4dp gap between highlights, and
 *   the first item's 12dp corner is concentric with the 16dp container.
 *
 * Every value reads a `--md-comp-menu-*` token first and falls back to the
 * spec value (in `rem`, so menus scale with the user's font size). Surface
 * locals are prefixed `--_mn-` and inherited (a group or a submenu re-sets
 * them), item locals `--_mi-`. Painted roles resolve through **priority chains
 * of locals** — each state only sets its own local and the chain picks the
 * strongest — so overlapping states never depend on stylesheet order, and
 * Prettier's class sorting is safe.
 *
 * Tailwind only generates classes it can see as **complete literals**, so every
 * fragment below is spelled out in full — never compose a variant prefix with a
 * utility. In arbitrary `calc()` values the operator is written `_-_` / `_*_`
 * (Tailwind turns a bare `-var(--_x)` / `*var(--_x)` into `var(-- x)`).
 */

/** MD3 menu color mappings: standard (surface-based) or vibrant (tertiary). */
export type MenuVariant = "standard" | "vibrant";

/** One surface (`standard`) or separate surfaces per `MenuGroup` (`grouped`). */
export type MenuLayout = "standard" | "grouped";

/**
 * MD3 web density steps: each step below `0` takes 4dp off the item height
 * (and half of that off its top / bottom space).
 */
export type MenuDensity = 0 | -1 | -2 | -3;

/**
 * Item motion: M3 **Expressive** springs as CSS `linear()` easings, sampled
 * from Compose's `ExpressiveMotionTokens` (mass 1, solved analytically, 0.2%
 * settle threshold) — the same curves the list family uses:
 *
 * - `--_mn-spatial` / `--_mn-sd` — **fast spatial**, `spring(0.6, 800)`,
 *   348ms, ~9.5% overshoot: the item shape morph and the check expanding in.
 * - `--_mn-fx` / `--_mn-fd` — **fast effects**, `spring(1, 3800)`, 137ms:
 *   every color, the state layer and the icon cross-fade.
 *
 * The popup itself moves on the shared overlay springs (`MOTION` in
 * `overlays/config.ts`). Reduced motion keeps the fades and drops every
 * spatial motion.
 */
export const ITEM_MOTION =
  "[--_mn-spatial:var(--md-comp-menu-spatial-easing,linear(0,0.027,0.098,0.198,0.315,0.437,0.557,0.67,0.771,0.858,0.931,0.988,1.031,1.062,1.082,1.092,1.095,1.092,1.085,1.076,1.064,1.053,1.042,1.031,1.021,1.013,1.006,1.001,0.997,0.994,0.992,0.991,0.991,0.991,0.992,0.993,0.994,0.995,0.996,0.997,1))] [--_mn-sd:var(--md-comp-menu-spatial-duration,348ms)] [--_mn-fx:var(--md-comp-menu-effects-easing,linear(0,0.099,0.285,0.47,0.623,0.74,0.824,0.883,0.923,0.95,0.968,0.98,0.987,0.992,0.995,0.997,1))] [--_mn-fd:var(--md-comp-menu-effects-duration,137ms)] motion-reduce:[--_mn-sd:0s]";

/**
 * The color roles of each mapping, as **inherited** surface locals (the
 * `StandardMenuTokens` / `VibrantMenuTokens` tables):
 *
 * | local          | standard                 | vibrant                  |
 * | -------------- | ------------------------ | ------------------------ |
 * | `--_mn-bg`     | surface-container-low    | tertiary-container       |
 * | `--_mn-on`     | on-surface               | on-tertiary-container    |
 * | `--_mn-on-v`   | on-surface-variant       | on-tertiary-container    |
 * | `--_mn-hi`     | on-surface-variant       | tertiary                 |
 * | `--_mn-st`     | on-surface               | on-tertiary-container    |
 * | `--_mn-sel-bg` | tertiary-container       | tertiary                 |
 * | `--_mn-sel-on` | on-tertiary-container    | on-tertiary              |
 * | `--_mn-dis`    | on-surface               | on-tertiary-container    |
 *
 * `--_mn-hi` is the icon color while an item is hovered / focused / pressed
 * (vibrant icons light up in `tertiary`). Disabled content is `--_mn-dis` at
 * 38%; a selected + disabled item keeps its selected roles at 38%.
 */
export const VARIANT: Record<MenuVariant, string> = {
  standard:
    "[--_mn-bg:var(--md-sys-color-surface-container-low)] [--_mn-on:var(--md-sys-color-on-surface)] [--_mn-on-v:var(--md-sys-color-on-surface-variant)] [--_mn-hi:var(--md-sys-color-on-surface-variant)] [--_mn-st:var(--md-sys-color-on-surface)] [--_mn-sel-bg:var(--md-sys-color-tertiary-container)] [--_mn-sel-on:var(--md-sys-color-on-tertiary-container)] [--_mn-dis:var(--md-sys-color-on-surface)]",
  vibrant:
    "[--_mn-bg:var(--md-sys-color-tertiary-container)] [--_mn-on:var(--md-sys-color-on-tertiary-container)] [--_mn-on-v:var(--md-sys-color-on-tertiary-container)] [--_mn-hi:var(--md-sys-color-tertiary)] [--_mn-st:var(--md-sys-color-on-tertiary-container)] [--_mn-sel-bg:var(--md-sys-color-tertiary)] [--_mn-sel-on:var(--md-sys-color-on-tertiary)] [--_mn-dis:var(--md-sys-color-on-tertiary-container)]",
};

/** Density as an inherited local: the 4dp steps taken off the item height. */
export const DENSITY: Record<`${MenuDensity}`, string> = {
  "0": "[--_mn-dy:0px]",
  "-1": "[--_mn-dy:0.25rem]",
  "-2": "[--_mn-dy:0.5rem]",
  "-3": "[--_mn-dy:0.75rem]",
};

/**
 * A painted menu surface (the content in the standard layout, each group in
 * the grouped layout): container color, elevation 2, 2dp vertical padding,
 * and a high-contrast frame. Corners are set by the caller.
 */
const SURFACE =
  "bg-[var(--md-comp-menu-container-color,var(--_mn-bg))] py-[var(--md-comp-menu-group-padding,0.125rem)] [box-shadow:var(--md-comp-menu-container-elevation,var(--md-sys-elevation-2))] forced-colors:border forced-colors:border-solid forced-colors:border-[color:CanvasText]";

/**
 * **Active / inactive shape morph.** A menu that has been focused and no
 * longer holds focus — the parent while its submenu is in use, or a submenu
 * the pointer has left for its parent — sets `--_mn-r-inact` (8dp,
 * `corner-small`); every surface corner reads it first. `data-visited` is
 * written on the first focus inside the menu (Compose's `hasBeenHovered`),
 * so a submenu that just opened under the pointer is still fully round.
 */
const INACTIVE =
  "[&[data-visited]:not(:focus-within)]:[--_mn-r-inact:var(--md-comp-menu-inactive-container-shape,var(--md-sys-shape-corner-small,0.5rem))] [transition:border-radius_var(--_mn-sd)_var(--_mn-spatial)]";

/**
 * The popup's enter / exit (Compose's `DropdownMenuPopupContent`): it scales
 * from 0.8 out of the anchor (`--radix-popper-transform-origin`, the same
 * point Compose's `calculateTransformOrigin` picks) on the fast-spatial
 * spring while fading in on fast effects; the exit goes back on fast effects
 * only. `data-presence` is written by the view once the popup is placed, so
 * the transition always runs from the closed look. Reduced motion keeps the
 * fade only. The overlay `MOTION` locals (`--_ov-*`) drive the timing.
 */
export const POPUP =
  "origin-[var(--radix-popper-transform-origin,top_left)] pointer-events-none scale-[var(--md-comp-menu-enter-scale,var(--md-comp-overlay-enter-scale,0.8))] opacity-0 [transition:scale_var(--_ov-ed)_var(--_ov-fx),opacity_var(--_ov-ed)_var(--_ov-fx),border-radius_var(--_mn-sd)_var(--_mn-spatial)] data-[presence=open]:pointer-events-auto data-[presence=open]:scale-100 data-[presence=open]:opacity-100 data-[presence=open]:[transition:scale_var(--_ov-sd)_var(--_ov-spatial),opacity_var(--_ov-ed)_var(--_ov-fx),border-radius_var(--_mn-sd)_var(--_mn-spatial)] motion-reduce:scale-100 motion-reduce:[transition:opacity_var(--_ov-ed)_var(--_ov-fx)] motion-reduce:data-[presence=open]:[transition:opacity_var(--_ov-ed)_var(--_ov-fx)]";

/** "Desktop menus can open instantly": the popup skips its motion. */
export const INSTANT = "[--_ov-sd:0s] [--_ov-ed:0s]";

/**
 * The menu content (the Radix `Content` / `SubContent` element): a column
 * that shrink-wraps its widest item (Compose's `IntrinsicSize.Max`), keyboard
 * focus never outlined (items show it), typography and roles inherited by
 * every part.
 */
export const CONTENT =
  "relative box-border flex w-max min-w-0 flex-col text-start text-label-large text-[color:var(--md-comp-menu-item-label-text-color,var(--_mn-on))] outline-none select-none [-webkit-tap-highlight-color:transparent]";

/** Per-layout container styling (see `MenuLayout`). */
export const LAYOUT: Record<MenuLayout, string> = {
  /**
   * One surface: 16dp corners (8dp while inactive), scrolls inside the room
   * Radix measures (`--radix-popper-available-height`) with a persistent,
   * thin scrollbar and contained overscroll.
   */
  standard: [
    SURFACE,
    INACTIVE,
    "rounded-[var(--_mn-r-inact,var(--md-comp-menu-container-shape,var(--md-sys-shape-corner-large,1rem)))] max-h-[var(--radix-popper-available-height,100dvh)] overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:thin]",
  ].join(" "),
  /**
   * Separate surfaces (`MenuGroup`s) 2dp apart on a transparent column. Gaps
   * are not for scrollable menus (MD3), so this layout never clips.
   */
  grouped: [
    INACTIVE,
    "gap-[var(--md-comp-menu-gap,0.125rem)] overflow-visible bg-transparent",
  ].join(" "),
};

/** `matchTriggerWidth`: at least as wide as the trigger; items may stretch. */
export const MATCH_TRIGGER =
  "min-w-[var(--radix-popper-anchor-width)] [--_mn-item-max:none]";

/**
 * A `MenuGroup` that is its own surface (a direct group of a grouped
 * content). Compose's `MenuDefaults.groupShape(index, count)`: the first
 * group has 16dp top / 8dp bottom corners, the middle ones 8dp, the last
 * 8dp top / 16dp bottom, a single one 16dp — and all 8dp while the menu is
 * inactive.
 */
export const SEGMENTED_GROUP = [
  SURFACE,
  "[--_mg-rt:var(--md-comp-menu-group-shape,var(--md-sys-shape-corner-small,0.5rem))] [--_mg-rb:var(--md-comp-menu-group-shape,var(--md-sys-shape-corner-small,0.5rem))] [&:nth-child(1_of_[data-slot=menu-group])]:[--_mg-rt:var(--md-comp-menu-container-shape,var(--md-sys-shape-corner-large,1rem))] [&:nth-last-child(1_of_[data-slot=menu-group])]:[--_mg-rb:var(--md-comp-menu-container-shape,var(--md-sys-shape-corner-large,1rem))]",
  "rounded-t-[var(--_mn-r-inact,var(--_mg-rt))] rounded-b-[var(--_mn-r-inact,var(--_mg-rb))] [transition:border-radius_var(--_mn-sd)_var(--_mn-spatial)]",
].join(" ");

/** A plain (non-surface) group: just a column. */
export const GROUP = "flex flex-col";

/**
 * Resets every **conditional** item local, so nothing leaks in from an
 * ancestor (custom content can nest anything). The state setters out-specify
 * these (they carry a pseudo-class or an attribute).
 */
const RESET =
  "[--_mi-rt:initial] [--_mi-rb:initial] [--_mi-r-sel:initial] [--_mi-bg-sel:initial] [--_mi-bg-seldis:initial] [--_mi-on-sel:initial] [--_mi-on-dis:initial] [--_mi-st-sel:initial] [--_mi-sl-off:initial] [--_mi-sl-press:initial] [--_mi-sl-focus:initial] [--_mi-sl-active:initial] [--_mi-sl-hover:initial] [--_mi-icon-hi:initial] [--_mi-ring:initial] [--_mi-rd:initial] [--_mi-sel:0] [--_mi-lb:1]";

/**
 * Item geometry:
 *
 * - inset 4dp from the container sides and 2dp above / below (the spec art's
 *   48dp pitch), 12dp side padding (16dp from the container — Material Web's
 *   leading / trailing space), 44dp min height minus the density step;
 * - 112–280dp wide (`--_mn-item-max: none` lets it stretch to a wider
 *   trigger);
 * - `--_mi-gap`: icon ↔ text, 8dp for touch and 12dp for a fine pointer —
 *   Compose's precision-pointer sizing (also Material Web's token value);
 * - `--_mi-icon`: the 20dp leading / trailing icon size.
 */
const GEOMETRY =
  "relative isolate mx-[var(--md-comp-menu-item-inset,0.25rem)] my-[var(--md-comp-menu-item-gap,0.125rem)] box-border flex min-h-[calc(var(--md-comp-menu-item-height,2.75rem)_-_var(--_mn-dy,0px))] max-w-[var(--_mn-item-max,var(--md-comp-menu-item-max-width,17.5rem))] min-w-[var(--md-comp-menu-item-min-width,7rem)] shrink-0 items-center ps-[var(--md-comp-menu-item-leading-space,0.75rem)] pe-[var(--md-comp-menu-item-trailing-space,0.75rem)] py-[calc(var(--md-comp-menu-item-top-space,0.5rem)_-_var(--_mn-dy,0px)_/_2)] [--_mi-gap:var(--md-comp-menu-item-between-space,0.5rem)] [@media(pointer:fine)]:[--_mi-gap:var(--md-comp-menu-item-between-space,0.75rem)] [--_mi-icon:var(--md-comp-menu-item-icon-size,1.25rem)]";

/**
 * Item **shape**: 4dp at rest; the first item of its group / menu has 12dp top
 * corners and the last 12dp bottom corners (concentric with the 16dp
 * container, `MenuDefaults.itemShape(index, count)`); a selected item is
 * 12dp all round. Morphs on the fast-spatial spring.
 */
const SHAPE =
  "[--_mi-r:var(--md-comp-menu-item-shape,var(--md-sys-shape-corner-extra-small,0.25rem))] [&:nth-child(1_of_[data-menu-item])]:[--_mi-rt:var(--md-comp-menu-item-first-child-shape,var(--md-sys-shape-corner-medium,0.75rem))] [&:nth-last-child(1_of_[data-menu-item])]:[--_mi-rb:var(--md-comp-menu-item-last-child-shape,var(--md-sys-shape-corner-medium,0.75rem))] rounded-ss-[var(--_mi-r-sel,var(--_mi-rt,var(--_mi-r)))] rounded-se-[var(--_mi-r-sel,var(--_mi-rt,var(--_mi-r)))] rounded-es-[var(--_mi-r-sel,var(--_mi-rb,var(--_mi-r)))] rounded-ee-[var(--_mi-r-sel,var(--_mi-rb,var(--_mi-r)))]";

/**
 * Item **paint** (the chains):
 *
 * - container = selected-disabled (38%) › selected › transparent;
 * - label = disabled (38%) › selected › `on-surface` / vibrant role;
 * - state layer (`::before`, under the content) in `--_mn-st` (or the
 *   selected content color) at disabled 0 › pressed 10% › focused 10% ›
 *   active (its submenu is open) 8% › hovered 8%;
 * - focus indicator: a 3dp `secondary` outline drawn **inward**, so it is
 *   never clipped by a scrolling menu nor spills into the 4dp gutter.
 */
const PAINT = [
  "[--_mi-sl:var(--_mi-sl-off,var(--_mi-sl-press,var(--_mi-sl-focus,var(--_mi-sl-active,var(--_mi-sl-hover,0%)))))] [--_state:var(--_mi-st-sel,var(--md-comp-menu-item-state-layer-color,var(--_mn-st)))]",
  "bg-[var(--_mi-bg-seldis,var(--_mi-bg-sel,var(--md-comp-menu-item-container-color,transparent)))] text-[color:var(--_mi-on-dis,var(--_mi-on-sel,var(--md-comp-menu-item-label-text-color,var(--_mn-on))))]",
  "outline-[length:var(--_mi-ring,0px)] -outline-offset-[var(--_mi-ring,0px)] outline-[color:var(--md-comp-menu-item-focus-indicator-color,var(--md-sys-color-secondary))] outline-solid",
  "[transition:background-color_var(--_mn-fd)_var(--_mn-fx),color_var(--_mn-fd)_var(--_mn-fx),border-radius_var(--_mn-sd)_var(--_mn-spatial)]",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[color-mix(in_srgb,var(--_state)_var(--_mi-sl),transparent)] before:content-[''] before:[transition:background-color_var(--_mn-fd)_var(--_mn-fx)]",
  "cursor-pointer forced-colors:border forced-colors:border-solid forced-colors:border-transparent forced-colors:outline-[color:Highlight]",
].join(" ");

/**
 * Item **states**. Radix marks the item under the pointer (or the keyboard)
 * `data-highlighted` and focuses it; `:focus-visible` adds the keyboard
 * layer + ring; a submenu trigger with an open submenu is `data-state=open`
 * (MD3's "active"). Selected = `data-selected` (a selected `MenuItem`) or
 * `aria-checked` true / mixed (checkbox and radio items). Disabled =
 * Radix's `data-disabled` or the focusable `aria-disabled`.
 */
const STATES = [
  "data-highlighted:[--_mi-sl-hover:calc(var(--md-sys-state-hover-opacity,0.08)_*_100%)] data-highlighted:[--_mi-icon-hi:var(--_mn-hi)]",
  "focus-visible:[--_mi-sl-focus:calc(var(--md-sys-state-focus-opacity,0.1)_*_100%)] focus-visible:[--_mi-ring:var(--md-comp-menu-item-focus-indicator-thickness,3px)] focus-visible:[--_mi-icon-hi:var(--_mn-hi)]",
  "active:[--_mi-sl-press:calc(var(--md-sys-state-pressed-opacity,0.1)_*_100%)] active:[--_mi-icon-hi:var(--_mn-hi)]",
  "data-[state=open]:[--_mi-sl-active:calc(var(--md-sys-state-hover-opacity,0.08)_*_100%)] data-[state=open]:[--_mi-icon-hi:var(--_mn-hi)]",
  "[&:is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-sel:1] [&:is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-r-sel:var(--md-comp-menu-item-selected-shape,var(--md-sys-shape-corner-medium,0.75rem))] [&:is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-bg-sel:var(--md-comp-menu-item-selected-container-color,var(--_mn-sel-bg))] [&:is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-on-sel:var(--md-comp-menu-item-selected-content-color,var(--_mn-sel-on))] [&:is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-st-sel:var(--md-comp-menu-item-selected-content-color,var(--_mn-sel-on))]",
  "[&:is([data-disabled],[aria-disabled=true])]:cursor-default [&:is([data-disabled],[aria-disabled=true])]:[--_mi-sl-off:0%] [&:is([data-disabled],[aria-disabled=true])]:[--_mi-rd:none] [&:is([data-disabled],[aria-disabled=true])]:[--_mi-on-dis:color-mix(in_srgb,var(--md-comp-menu-item-disabled-content-color,var(--_mn-dis))_38%,transparent)]",
  "[&:is([data-disabled],[aria-disabled=true]):is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-on-dis:color-mix(in_srgb,var(--md-comp-menu-item-selected-content-color,var(--_mn-sel-on))_38%,transparent)] [&:is([data-disabled],[aria-disabled=true]):is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:[--_mi-bg-seldis:color-mix(in_srgb,var(--md-comp-menu-item-selected-container-color,var(--_mn-sel-bg))_38%,transparent)]",
  // The leading slot collapses for an item whose only leading element is the
  // selected check (Compose's `AnimatedVisibility(expandHorizontally)`).
  "data-[leading=check]:[--_mi-lb:0]",
  // Windows High Contrast: a selected item gets a visible frame.
  "forced-colors:[&:is([data-selected=true],[aria-checked=true],[aria-checked=mixed])]:border-[color:Highlight]",
].join(" ");

/** The whole item (every kind: action, checkbox, radio, submenu trigger). */
export const ITEM = [
  "group/menu-item no-underline",
  ITEM_MOTION,
  RESET,
  GEOMETRY,
  SHAPE,
  PAINT,
  STATES,
].join(" ");

/** The item's ripple layer: hidden while the item is disabled. */
export const RIPPLE = "[display:var(--_mi-rd,block)]";

/**
 * Leading slot. `--_mi-lx` (0…1) is how open it is: always 1 for an icon or
 * an `inset` item, and the selected state for the expanding check. Width and
 * end margin spring on fast spatial; the fade runs on fast effects.
 */
export const LEADING =
  "[--_mi-lx:max(var(--_mi-sel),var(--_mi-lb))] relative grid shrink-0 place-items-center self-center overflow-visible w-[calc(var(--_mi-icon)_*_var(--_mi-lx))] h-[var(--_mi-icon)] me-[calc(var(--_mi-gap)_*_var(--_mi-lx))] text-[color:var(--_mi-on-dis,var(--_mi-on-sel,var(--_mi-icon-hi,var(--md-comp-menu-item-leading-icon-color,var(--_mn-on-v)))))] [transition:width_var(--_mn-sd)_var(--_mn-spatial),margin_var(--_mn-sd)_var(--_mn-spatial),color_var(--_mn-fd)_var(--_mn-fx)] [&_svg]:size-[var(--_mi-icon)] [&_svg]:shrink-0";

/** A leading icon layer (stacked in the slot's single grid cell). */
export const LEADING_ICON =
  "col-start-1 row-start-1 flex items-center justify-center [transition:opacity_var(--_mn-fd)_var(--_mn-fx),scale_var(--_mn-sd)_var(--_mn-spatial)]";

/** The resting icon of an item that swaps icons when selected: fades out. */
export const LEADING_REST = "opacity-[calc(1_-_var(--_mi-sel))]";

/** The selected icon (or the expanding check): fades + grows in. */
export const LEADING_SELECTED =
  "opacity-[var(--_mi-sel)] scale-[calc(0.6_+_0.4_*_var(--_mi-sel))] motion-reduce:scale-100";

/** Text column: label over supporting text, taking the free width. */
export const TEXT =
  "flex min-w-0 flex-1 flex-col justify-center [overflow-wrap:anywhere]";

/** Label text — label-large (inherited from the item). */
export const LABEL_TEXT = "text-label-large";

/** Supporting text — body-small, `on-surface-variant`. */
export const SUPPORTING_TEXT =
  "text-body-small text-[color:var(--_mi-on-dis,var(--_mi-on-sel,var(--md-comp-menu-item-supporting-text-color,var(--_mn-on-v))))] [transition:color_var(--_mn-fd)_var(--_mn-fx)]";

/**
 * Trailing slot — badge, trailing supporting text (a keyboard shortcut) and
 * a trailing icon (or the submenu arrow), 8dp after the text.
 */
export const TRAILING =
  "ms-[var(--md-comp-menu-item-trailing-gap,0.5rem)] flex shrink-0 items-center gap-[var(--md-comp-menu-item-trailing-gap,0.5rem)] text-[color:var(--_mi-on-dis,var(--_mi-on-sel,var(--_mi-icon-hi,var(--md-comp-menu-item-trailing-icon-color,var(--_mn-on-v)))))] [transition:color_var(--_mn-fd)_var(--_mn-fx)] [&_svg]:size-[var(--_mi-icon)] [&_svg]:shrink-0";

/** Trailing supporting text — label-large, `on-surface-variant`. */
export const TRAILING_TEXT =
  "text-label-large whitespace-nowrap text-[color:var(--_mi-on-dis,var(--_mi-on-sel,var(--md-comp-menu-item-trailing-supporting-text-color,var(--_mn-on-v))))]";

/** The submenu arrow: mirrored for right-to-left. */
export const SUBMENU_ICON = "rtl:-scale-x-100";

/**
 * Group label: 32dp high, label-large in `on-surface-variant`, aligned with
 * the item text (4dp inset + 12dp, Compose's `DropdownMenuGroupLabel`).
 */
export const LABEL =
  "mx-[var(--md-comp-menu-item-inset,0.25rem)] flex min-h-[var(--md-comp-menu-label-height,2rem)] shrink-0 items-center ps-[var(--md-comp-menu-item-leading-space,0.75rem)] pe-1 text-label-large text-[color:var(--md-comp-menu-label-text-color,var(--_mn-on-v))]";

/**
 * Divider: 1dp `outline-variant`, 12dp side / 2dp vertical padding
 * (`MenuDefaults.HorizontalDividerPadding`). A border, so it survives
 * `forced-colors`. Reads the divider family's tokens too.
 */
export const DIVIDER =
  "mx-[var(--md-comp-menu-divider-inset,0.75rem)] my-[var(--md-comp-menu-divider-space,0.125rem)] h-0 shrink-0 border-0 border-t-[length:var(--md-comp-menu-divider-thickness,var(--md-comp-divider-thickness,1px))] border-solid border-[color:var(--md-comp-menu-divider-color,var(--md-comp-divider-color,var(--md-sys-color-outline-variant)))]";

/**
 * Added to the trigger: MD3 keeps the opening button "the same visually, with
 * the addition of a pressed state" while its menu is open. Targets the button
 * family's `::before` state layer.
 */
export const TRIGGER_OPEN = "data-[state=open]:before:opacity-[0.1]";

/** Default distance between a submenu and its trigger item (4dp inset + 2dp gap). */
export const SUB_SIDE_OFFSET = 6;

/** Lines the submenu's first item up with its trigger (2dp padding + 2dp margin). */
export const SUB_ALIGN_OFFSET = -4;

/** Default room kept between a menu and the viewport edges, in px. */
export const COLLISION_PADDING = 8;
