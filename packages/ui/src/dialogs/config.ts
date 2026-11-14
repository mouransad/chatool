/*
 * Shared configuration for the `@chatool/ui` **dialog** family — the
 * Material 3 (Expressive) dialog, ported value-for-value from:
 *
 * - m3.material.io/components/dialogs (overview, specs, guidelines,
 *   accessibility): two variants, **basic** and **full-screen**; basic
 *   anatomy = container, optional icon, optional headline, supporting text,
 *   optional divider, button label text, scrim. Container `corner-extra-
 *   large` (28dp), min 280dp / max 560dp wide, 24dp padding on every side,
 *   16dp icon → headline, 16dp headline → body, 24dp body → actions, 8dp
 *   between buttons, 24dp icon, centered headline with an icon and start-
 *   aligned without. Colors: surface-container-high container, secondary
 *   icon, on-surface headline, on-surface-variant supporting text, primary
 *   button labels, scrim. "Buttons are aligned to the trailing edge … the
 *   confirmation button is always closest to the edge"; stacked buttons put
 *   "confirming actions above dismissive actions". Full-screen dialogs fill
 *   the screen ("for compact breakpoints only … for medium and expanded
 *   breakpoints, use a basic dialog"), 0dp corners, a header with the close
 *   affordance (24dp ✕) as "the only navigation option", a start-aligned
 *   title-large headline, a text-button confirm ("Save"), an optional 56dp
 *   bottom action bar and 24dp side padding. Basic dialogs "can be custom-
 *   positioned anywhere on larger screens, respecting [a 56dp margin]".
 *   "The dialog title is pinned at the top, with buttons pinned at the
 *   bottom" while the content scrolls; "dialogs don't scroll with elements
 *   outside of the dialog". Initial focus "on the first interactive
 *   element", Tab / Shift+Tab cycle, Escape closes, "on web, basic dialogs
 *   should have the alert dialog role".
 * - Compose `material3` `AlertDialog.kt` + `tokens/DialogTokens.kt`: the same
 *   tokens (container `SurfaceContainerHigh`, `CornerExtraLarge`, headline
 *   `HeadlineSmall`, supporting text `BodyMedium`, icon `Secondary` 24dp,
 *   actions `LabelLarge` in `Primary`), 280–560dp, `IconPadding` /
 *   `TitlePadding` 16dp, text padding 24dp, 8dp main + cross axis button
 *   spacing in a `FlowRow` whose layout direction is flipped so the confirm
 *   button is at the end of the row and **on top** once the row wraps, and
 *   the **precision-pointer** sizing (`shouldUsePrecisionPointerComponent
 *   Sizing`): 20dp container padding, 16dp text padding and a 20sp / 26sp
 *   headline — our `density="compact"`.
 * - Material Web `dialog/internal/{dialog.ts,_dialog.scss,animations.ts}` +
 *   `tokens/…/_md-comp-dialog.scss` / `_md-comp-full-screen-dialog.scss`:
 *   the web layout (max `min(560px, 100% − 48px)`), the 32% scrim, scroll
 *   dividers that appear only while content is scrolled away (an
 *   `IntersectionObserver` on two anchors), `form method="dialog"` closing
 *   with the submitter's `value` as `returnValue`, the open / close
 *   choreography (below), the full-screen `surface` container, the 56dp
 *   header in `title-large` that turns `surface-container` once the content
 *   scrolls, and the 56dp action bar.
 * - MDC-Android `dialog/res`: the M3 **Expressive** alert dialog layout
 *   (`m3expressive_alert_dialog`: 24dp top / bottom padding, a headline of up
 *   to 4 lines, center-stacked icon + headline), elevation level 3, 28dp
 *   corners.
 * - The spec art (pixel-sampled): action labels sit 40dp from the trailing
 *   edge and 40dp apart — the 24dp padding plus a text button's own 16dp
 *   side padding, 8dp apart; the full-screen ✕ glyph sits 16dp from the
 *   edge and the title starts at 56dp.
 *
 * Every value reads a `--md-comp-dialog-*` token first and falls back to the
 * spec value (in `rem`, so dialogs scale with the user's font size). Locals
 * are prefixed `--_dl-`.
 *
 * Tailwind only generates classes it can see as **complete literals**, so
 * every fragment below is spelled out in full — never compose a variant
 * prefix with a utility. In arbitrary `calc()` values the operator is written
 * `_-_` / `_*_` (Tailwind turns a bare `-var(--_x)` into `var(-- x)`).
 */

/** MD3 dialog variants (`adaptive` = full-screen below 600dp, basic above). */
export type DialogVariant = "basic" | "full-screen" | "adaptive";

/** The layout a dialog actually renders (`adaptive` resolved). */
export type DialogLayout = "basic" | "full-screen";

/**
 * Where a basic dialog sits. MD3: centered by default; on larger screens it
 * "can be custom-positioned anywhere … respecting [a 56dp] margin".
 */
export type DialogPosition =
  | "center"
  | "top"
  | "bottom"
  | "start"
  | "end"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end";

/** `compact` = Compose's precision-pointer (desktop) sizing. */
export type DialogDensity = "default" | "compact";

/** MD3: the compact window class ends at 600dp. */
export const COMPACT_QUERY = "(width < 600px)";

/**
 * **Motion** — Material Web's dialog choreography (the M3 web reference),
 * re-timed on M3 **Expressive** springs sampled from Compose's
 * `ExpressiveMotionTokens` as CSS `linear()` (mass 1, solved analytically,
 * 0.2% settle threshold):
 *
 * - **Enter.** The dialog slides 50px into place while its container grows
 *   from 35% of its height to full, both on the **default spatial** spring
 *   `spring(0.8, 380)` (412ms, a ~1.5% settle overshoot) — `--_dl-sp` /
 *   `--_dl-sd`; the container fades in over the first 50ms; the headline and
 *   body fade in after 50ms over 200ms, the actions after 150ms over 150ms
 *   (Material Web's 250ms / 300ms with 20% / 50% holds); the scrim fades to
 *   32% on **slow effects** `spring(1, 800)` (299ms) — `--_dl-se` / `--_dl-sed`.
 * - **Exit.** Everything gets out of the way in 150ms: slide and shrink on
 *   `emphasized-accelerate` `cubic-bezier(0.3, 0, 0.8, 0.15)` (`--_dl-xe` /
 *   `--_dl-xd`), content fades in 100ms, the container fades in the last
 *   50ms, the scrim in 150ms. Exits never bounce.
 * - **Full-screen**: slides up 56dp on the default spatial spring while
 *   fading on **default effects** `spring(1, 1600)` (212ms, `--_dl-fx` /
 *   `--_dl-fd`).
 *
 * Every duration is a local, so `instant` (and `--md-comp-dialog-*-duration:
 * 0s`) switch motion off, and `prefers-reduced-motion` keeps only the fades.
 */
export const MOTION =
  "[--_dl-sp:var(--md-comp-dialog-spatial-easing,linear(0,0.031,0.107,0.209,0.32,0.433,0.538,0.634,0.718,0.789,0.847,0.894,0.931,0.959,0.979,0.994,1.004,1.01,1.013,1.015,1.015,1.014,1.013,1.011,1.01,1.008,1.006,1.005,1.004,1.003,1))] [--_dl-sd:var(--md-comp-dialog-spatial-duration,412ms)] [--_dl-fx:var(--md-comp-dialog-effects-easing,linear(0,0.099,0.285,0.471,0.624,0.741,0.825,0.884,0.924,0.951,0.968,0.98,0.987,0.992,0.995,0.997,1))] [--_dl-fd:var(--md-comp-dialog-effects-duration,212ms)] [--_dl-se:var(--md-comp-dialog-scrim-easing,linear(0,0.068,0.208,0.362,0.504,0.624,0.72,0.795,0.851,0.893,0.924,0.946,0.962,0.973,0.981,0.987,0.991,0.994,0.996,0.997,1))] [--_dl-sed:var(--md-comp-dialog-scrim-duration,299ms)] [--_dl-xe:var(--md-comp-dialog-exit-easing,cubic-bezier(0.3,0,0.8,0.15))] [--_dl-xd:var(--md-comp-dialog-exit-duration,150ms)] [--_dl-bgd:50ms] [--_dl-bgx:100ms] [--_dl-cd:200ms] [--_dl-cdl:50ms] [--_dl-ad:150ms] [--_dl-adl:150ms] [--_dl-cx:100ms] [--_dl-ty:calc(var(--md-comp-dialog-enter-offset,50px)_*_-1)] [--_dl-h0:var(--md-comp-dialog-enter-height,35%)] motion-reduce:[--_dl-ty:0px] motion-reduce:[--_dl-h0:100%]";

/** `instant`: every duration and delay to zero (no enter / exit motion). */
export const INSTANT =
  "[--_dl-sd:0s] [--_dl-fd:0s] [--_dl-sed:0s] [--_dl-xd:0s] [--_dl-bgd:0s] [--_dl-bgx:0s] [--_dl-cd:0s] [--_dl-cdl:0s] [--_dl-ad:0s] [--_dl-adl:0s] [--_dl-cx:0s]";

/**
 * The **layer**: the native `<dialog>` itself, shown with `showModal()` so
 * the browser puts it in the **top layer** (above every stacking context
 * and `overflow` clip, no `z-index`) and makes the rest of the page inert.
 * It covers the viewport (transparent), holds the scrim and lays the surface
 * out; the user-agent box (`max-width` / `max-height`, border, padding,
 * `Canvas` colors, `overflow: auto`) and `::backdrop` are undone — the scrim
 * is our own element so it can animate in every browser.
 *
 * The margin `--_dl-m` keeps a basic dialog 24dp from the edges
 * (Material Web's `100% − 48px`), plus the device's safe-area insets.
 */
export const LAYER =
  "group/dialog fixed inset-0 m-0 hidden h-dvh max-h-none w-dvw max-w-none overflow-hidden border-0 bg-transparent p-0 text-[color:inherit] outline-none backdrop:bg-transparent [&[open]]:flex";

/** The basic layer's margin box (24dp, or 56dp off-center) + safe areas. */
export const LAYER_BASIC =
  "pt-[calc(var(--_dl-m)_+_env(safe-area-inset-top,0px))] pr-[calc(var(--_dl-m)_+_env(safe-area-inset-right,0px))] pb-[calc(var(--_dl-m)_+_env(safe-area-inset-bottom,0px))] pl-[calc(var(--_dl-m)_+_env(safe-area-inset-left,0px))] [--_dl-m:var(--md-comp-dialog-edge-margin,1.5rem)]";

/**
 * Basic-dialog placement: flex alignment of the surface inside the layer.
 * Off-center positions use MD3's 56dp edge margin on medium+ windows
 * (`--md-comp-dialog-positioned-edge-margin`). Logical (`start` / `end`)
 * so RTL mirrors them.
 */
export const POSITION: Record<DialogPosition, string> = {
  center: "items-center justify-center",
  top: "items-start justify-center min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  bottom:
    "items-end justify-center min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  start:
    "items-center justify-start min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  end: "items-center justify-end min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  "top-start":
    "items-start justify-start min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  "top-end":
    "items-start justify-end min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  "bottom-start":
    "items-end justify-start min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
  "bottom-end":
    "items-end justify-end min-[600px]:[--_dl-m:var(--md-comp-dialog-positioned-edge-margin,3.5rem)]",
};

/** Positions that slide up from below (the container grows upward too). */
export const FROM_BELOW: ReadonlySet<DialogPosition> = new Set([
  "bottom",
  "bottom-start",
  "bottom-end",
]);

/**
 * The **scrim**: MD3 "surfaces behind the container are scrimmed with a
 * temporary overlay" — `scrim` at 32% (Material Web), fading in on slow
 * effects and out in 150ms. A press that starts and ends on it is a light
 * dismiss (see the content's logic).
 */
export const SCRIM =
  "absolute inset-0 bg-[var(--md-comp-dialog-scrim-color,var(--md-sys-color-scrim))] opacity-0 [transition:opacity_var(--_dl-xd)_linear] group-data-[state=open]/dialog:opacity-[var(--md-comp-dialog-scrim-opacity,0.32)] group-data-[state=open]/dialog:[transition:opacity_var(--_dl-sed)_var(--_dl-se)] forced-colors:hidden";

/**
 * The **surface** (basic): fit-content between 280dp and 560dp wide, never
 * taller than the layer. The painted container is its `::before` (color,
 * 28dp corners, elevation 3), so it can grow 35% → 100% on enter without
 * squashing the content or its corners; the content sits in the clipping
 * `container` above it. Density locals: `--_dl-pad` (24dp / 20dp),
 * `--_dl-gap` (body → actions, 24dp / 16dp).
 */
export const SURFACE_BASIC =
  "group/dialog-surface relative z-[1] flex max-h-full min-h-0 w-auto max-w-[min(var(--md-comp-dialog-container-max-width,35rem),100%)] min-w-[min(var(--md-comp-dialog-container-min-width,17.5rem),100%)] flex-col rounded-[var(--md-comp-dialog-container-shape,var(--md-sys-shape-corner-extra-large))] text-[color:var(--md-comp-dialog-supporting-text-color,var(--md-sys-color-on-surface-variant))] outline-none [translate:0_var(--_dl-ty)] [transition:translate_var(--_dl-xd)_var(--_dl-xe)] group-data-[state=open]/dialog:[translate:none] group-data-[state=open]/dialog:[transition:translate_var(--_dl-sd)_var(--_dl-sp)] before:absolute before:inset-x-0 before:top-0 before:-z-[1] before:h-[var(--_dl-h0)] before:rounded-[inherit] before:bg-[var(--md-comp-dialog-container-color,var(--md-sys-color-surface-container-high))] before:opacity-0 before:[box-shadow:var(--md-comp-dialog-container-elevation,var(--md-sys-elevation-3))] before:[transition:height_var(--_dl-xd)_var(--_dl-xe),opacity_var(--_dl-bgd)_linear_var(--_dl-bgx)] before:content-[''] group-data-[state=open]/dialog:before:h-full group-data-[state=open]/dialog:before:opacity-100 group-data-[state=open]/dialog:before:[transition:height_var(--_dl-sd)_var(--_dl-sp),opacity_var(--_dl-bgd)_linear] forced-colors:before:border-2 forced-colors:before:border-solid forced-colors:before:border-[color:CanvasText]";

/** Bottom-positioned basic dialogs rise from below and grow upward. */
export const SURFACE_FROM_BELOW =
  "[--_dl-ty:var(--md-comp-dialog-enter-offset,50px)] motion-reduce:[--_dl-ty:0px] before:top-auto before:bottom-0";

/**
 * The **surface** (full-screen): the whole layer, square corners, the
 * `surface` color; slides up 56dp while fading in.
 */
export const SURFACE_FULL_SCREEN =
  "group/dialog-surface relative z-[1] flex h-full w-full flex-col rounded-[var(--md-comp-dialog-full-screen-container-shape,0px)] bg-[var(--md-comp-dialog-full-screen-container-color,var(--md-sys-color-surface))] text-[color:var(--md-comp-dialog-supporting-text-color,var(--md-sys-color-on-surface-variant))] opacity-0 outline-none [translate:0_var(--md-comp-dialog-full-screen-enter-offset,3.5rem)] [transition:translate_var(--_dl-xd)_var(--_dl-xe),opacity_var(--_dl-xd)_linear] group-data-[state=open]/dialog:[translate:none] group-data-[state=open]/dialog:opacity-100 group-data-[state=open]/dialog:[transition:translate_var(--_dl-sd)_var(--_dl-sp),opacity_var(--_dl-fd)_var(--_dl-fx)] motion-reduce:[translate:none] pt-[env(safe-area-inset-top,0px)] pr-[env(safe-area-inset-right,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)]";

/**
 * The full-screen layer: edge to edge (the surface pads itself for the
 * safe areas, so its color reaches under a notch / home indicator).
 */
export const LAYER_FULL_SCREEN = "items-stretch justify-stretch";

/** Density locals, set on the surface. */
export const DENSITY: Record<DialogDensity, string> = {
  default:
    "[--_dl-pad:var(--md-comp-dialog-container-padding,1.5rem)] [--_dl-gap:var(--md-comp-dialog-body-actions-space,1.5rem)]",
  compact:
    "[--_dl-pad:var(--md-comp-dialog-compact-container-padding,1.25rem)] [--_dl-gap:var(--md-comp-dialog-compact-body-actions-space,1rem)]",
};

/**
 * The **container**: lays the parts out in a column, clips them to the
 * corners, and fades them in after the container has started to grow
 * (every child reads `--_dl-cd` / `--_dl-cdl`, which the actions override).
 */
export const CONTAINER =
  "flex min-h-0 flex-1 flex-col overflow-hidden rounded-[inherit] [&>*]:opacity-0 [&>*]:[transition:opacity_var(--_dl-cx)_linear] group-data-[state=open]/dialog:[&>*]:opacity-100 group-data-[state=open]/dialog:[&>*]:[transition:opacity_var(--_dl-cd)_linear_var(--_dl-cdl)]";
