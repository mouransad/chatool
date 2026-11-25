/*
 * Shared configuration for the `@chatool/ui` **navigation** family — the MD3
 * Expressive navigation bar and navigation rail. Both render the **same
 * navigation item** (`navigation-item.tsx`); everything that differs between
 * them (and between a bar's vertical / horizontal items, or a rail's collapsed
 * / expanded state) is a set of **inherited locals** the container sets and
 * the item reads. So one item, server-rendered with no context, lays itself
 * out for wherever it sits, and a change of container state *morphs* it.
 *
 * Sources (researched live):
 *
 * - m3.material.io — navigation bar / navigation rail guidelines, specs (and
 *   their measured spec art) and accessibility pages.
 * - Compose `material3`: `ShortNavigationBar.kt` (the Expressive "flexible"
 *   bar), `WideNavigationRail.kt` (the Expressive collapsed / expanded /
 *   modal rail), `NavigationItem.kt` (the shared item + its animated layout)
 *   and the tokens `NavigationBarTokens`, `NavigationBar{Vertical,Horizontal}
 *   ItemTokens`, `NavigationRail{Collapsed,Expanded,BaselineItem,Color,
 *   Vertical,Horizontal}ItemTokens`.
 * - Material Web tokens v34 `md-comp-nav-bar*` / `md-comp-nav-rail*`, and
 *   MDC-Android `Widget.Material3Expressive.BottomNavigationView`.
 *
 * Measurements (dp → rem at 16px):
 *
 * | element                         | bar · vertical | bar · horizontal | rail · collapsed | rail · expanded |
 * | ------------------------------- | -------------- | ---------------- | ---------------- | --------------- |
 * | container                       | 64 tall        | 64 tall          | 96 wide          | 220–360 wide    |
 * | item padding (block)            | 6 / 6          | 12 / 12          | 6 / 6 (64 min)   | 0 (56 tall)     |
 * | active indicator                | 56 × 32        | hug × 40         | 56 × 32          | hug × 56        |
 * | indicator padding (inline)      | 16             | 16               | 16               | 16              |
 * | icon ↔ label                    | 4 (below)      | 4 (beside)       | 4 (below)        | 8 (beside)      |
 * | label type                      | label-medium   | label-medium     | label-medium     | label-large     |
 * | item spacing                    | equal width    | centered         | 4                | 0               |
 *
 * Icons are 24dp everywhere. The collapsed rail centers its 56dp indicator
 * (`(96 − 56) / 2 = 20dp`) and the expanded rail starts it at 20dp, so the
 * icon sits at **36dp in both states** and never moves while the rail
 * expands — only the label hands over and the indicator grows.
 *
 * Tailwind only generates classes it can see as **complete literals**, so the
 * fragments below are spelled out in full.
 */

/**
 * M3 **Expressive** motion as CSS `linear()` easings sampled from the real
 * springs in Compose's `ExpressiveMotionTokens` (mass 1, solved analytically,
 * sampled to a 0.2% settle threshold) — the same curves the rest of the
 * library uses:
 *
 * - `--_nv-spatial` / `--_nv-sd` — **default spatial**, `spring(0.8, 380)`,
 *   412ms, ~1.5% overshoot. Compose drives the indicator's expansion
 *   (`animateIndicatorProgressAsState`), the rail's width and the item's
 *   top-icon ⇄ start-icon morph (`iconPositionProgress`) on it.
 * - `--_nv-fast` / `--_nv-fd` — **fast spatial**, `spring(0.6, 800)`, 348ms,
 *   ~9.5% overshoot. Compose's modal rail opens on it.
 * - `--_nv-effects` / `--_nv-ed` — **default effects**, `spring(1, 1600)`,
 *   212ms. Label / icon colors (`StyledLabel(animateColor = true)`), fades.
 *
 * Override per app or per component with `--md-comp-nav-spatial-easing` /
 * `-spatial-duration`, `--md-comp-nav-fast-spatial-easing` /
 * `-fast-spatial-duration`, `--md-comp-nav-effects-easing` /
 * `-effects-duration`. Under `prefers-reduced-motion` spatial motion is
 * instant; fades remain.
 */
export const MOTION =
  "[--_nv-spatial:var(--md-comp-nav-spatial-easing,linear(0,0.031,0.107,0.209,0.32,0.433,0.538,0.634,0.718,0.789,0.847,0.894,0.931,0.959,0.979,0.994,1.004,1.01,1.013,1.015,1.015,1.014,1.013,1.011,1.01,1.008,1.006,1.005,1.004,1.003,1))] [--_nv-sd:var(--md-comp-nav-spatial-duration,412ms)] [--_nv-fast:var(--md-comp-nav-fast-spatial-easing,linear(0,0.027,0.098,0.198,0.315,0.437,0.557,0.67,0.771,0.858,0.931,0.988,1.031,1.062,1.082,1.092,1.095,1.092,1.085,1.076,1.064,1.053,1.042,1.031,1.021,1.013,1.006,1.001,0.997,0.994,0.992,0.991,0.991,0.991,0.992,0.993,0.994,0.995,0.996,0.997,1))] [--_nv-fd:var(--md-comp-nav-fast-spatial-duration,348ms)] [--_nv-effects:var(--md-comp-nav-effects-easing,linear(0,0.081,0.242,0.412,0.561,0.681,0.772,0.84,0.889,0.924,0.948,0.965,0.976,0.984,0.989,0.993,0.995,0.997,1))] [--_nv-ed:var(--md-comp-nav-effects-duration,212ms)] motion-reduce:[--_nv-sd:0s] motion-reduce:[--_nv-fd:0s]";

/** Selector of a navigation item's interactive element (bar or rail). */
export const ITEM_SELECTOR = "[data-nav-item]";

/*
 * ── The item ────────────────────────────────────────────────────────────────
 *
 * Anatomy (one DOM for every layout):
 *
 *   <li data-slot="nav-bar-item | nav-rail-item">
 *     <a | button data-nav-item>              ← full-width target (MD3)
 *       <span frame>                          ← the indicator's box: 16dp
 *         <span track>                           inline padding, icon, label
 *           <span indicator/>                 ← grows from the center
 *           <Ripple/>                         ← clipped to the indicator shape
 *         </span>
 *         <span icon> <Badge>…</Badge> </span>
 *         <span label>  "start" label (beside the icon, inside the indicator)
 *       </span>
 *       <span top-label aria-hidden>             "top" label (below the icon)
 *     </a>
 *   </li>
 *
 * The **start label is the accessible one** (always in the tree; collapsed to
 * zero width or faded out when not shown); the top label is a decorative copy.
 *
 * Locals the containers set (inherited; item fallbacks = bar · vertical):
 *
 * - `--_ni-pt` / `--_ni-pb` item padding-block · `--_ni-min-h` item min-height
 * - `--_ni-ms` / `--_ni-me` frame margin-inline (`auto` centers it)
 * - `--_ni-fw` frame width (`max-content`) · `--_ni-fh` frame height
 * - `--_ni-tw` track (state layer) width — `100%` of the frame, or `3.5rem`
 *   while a rail is collapsed (its frame still holds the faded start label)
 * - `--_ni-lmax` / `--_ni-lgap` / `--_ni-lo` start label max-width / gap /
 *   opacity · `--_ni-ldelay` / `--_ni-ldur` its fade delay / duration
 * - `--_ni-tl-rows` / `--_ni-tl-mt` / `--_ni-tl-o` top label row (`1fr` /
 *   `0fr`) / margin-top / opacity · `--_ni-tdelay` / `--_ni-tdur` its fade
 * - `--_ni-sl-ff` / `-fs` / `-lh` / `-fw` / `-ls` start label typescale
 * - colors: `--_ni-ind`, `--_ni-icon`, `--_ni-icon-on`, `--_ni-label`,
 *   `--_ni-label-on` (top, selected), `--_ni-label-in` (start, selected),
 *   `--_ni-state`, `--_ni-state-on`, `--_ni-focus`
 */

/**
 * The state-layer priority chain: pressed › focused › hovered › none. Each
 * pseudo-class only sets its own local, so the result never depends on rule
 * order. `hover:` only matches on hover-capable devices (no sticky touch hover).
 */
const STATE =
  "[--_ni-sl:var(--_ni-sl-press,var(--_ni-sl-focus,var(--_ni-sl-hover,0)))] hover:[--_ni-sl-hover:var(--md-sys-state-hover-opacity,0.08)] focus-visible:[--_ni-sl-focus:var(--md-sys-state-focus-opacity,0.1)] active:[--_ni-sl-press:var(--md-sys-state-pressed-opacity,0.1)]";

/**
 * Item geometry transitions — every spatial property rides the default
 * spatial spring, so a rail expanding (or a bar crossing a breakpoint) morphs
 * its items in one motion.
 */
const ITEM_TRANSITION =
  "[transition:padding_var(--_nv-sd)_var(--_nv-spatial),min-height_var(--_nv-sd)_var(--_nv-spatial)]";

/**
 * The item's interactive element (`<a>` / `<button>` / slotted child) — the
 * full-width touch target. `group/nav-item` drives every child state.
 */
export const ITEM = `group/nav-item relative flex w-full min-w-0 flex-1 cursor-pointer select-none flex-col justify-center bg-transparent p-0 text-inherit no-underline outline-none [-webkit-tap-highlight-color:transparent] [border:0] [font:inherit] min-h-[var(--_ni-min-h,0px)] pt-[var(--_ni-pt,0.375rem)] pb-[var(--_ni-pb,0.375rem)] aria-disabled:pointer-events-none disabled:pointer-events-none ${STATE} ${ITEM_TRANSITION}`;

/**
 * The indicator's box: icon + start label with the 16dp indicator padding.
 * Its margins position it (centered in a bar, at 20dp in a rail).
 */
export const FRAME =
  "relative isolate flex shrink-0 items-center px-4 h-[var(--_ni-fh,2rem)] w-[var(--_ni-fw,max-content)] ms-[var(--_ni-ms,auto)] me-[var(--_ni-me,auto)] [transition:height_var(--_nv-sd)_var(--_nv-spatial),margin_var(--_nv-sd)_var(--_nv-spatial),width_var(--_nv-sd)_var(--_nv-spatial)]";

/**
 * The track: the indicator-shaped region that hosts the **state layer**
 * (`::before`, MD3 8% hover / 10% focus / 10% pressed in the selected or
 * unselected state color), the **focus indicator** (3dp `secondary` outline,
 * 2dp out, following the pill — Compose's `focusRingShape = indicatorShape`)
 * and the clipped **ripple**. MD3: on hover "the active indicator appears in a
 * reduced state".
 */
export const TRACK =
  "pointer-events-none absolute inset-y-0 start-0 w-[var(--_ni-tw,100%)] rounded-[var(--_ni-shape,var(--md-sys-shape-corner-full,9999px))] [--_state:var(--_ni-state,var(--md-sys-color-on-secondary-container))] group-data-[selected]/nav-item:[--_state:var(--_ni-state-on,var(--md-sys-color-on-secondary-container))] before:absolute before:inset-0 before:rounded-[inherit] before:bg-[var(--_state)] before:opacity-[var(--_ni-sl)] before:content-[''] before:[transition:opacity_var(--_nv-ed)_var(--_nv-effects)] outline-0 outline-offset-2 outline-[color:var(--_ni-focus,var(--md-sys-color-secondary))] group-focus-visible/nav-item:outline-3 group-focus-visible/nav-item:outline-solid group-aria-disabled/nav-item:before:hidden group-disabled/nav-item:before:hidden [transition:width_var(--_nv-sd)_var(--_nv-spatial)] forced-colors:group-focus-visible/nav-item:outline-[CanvasText]";

/**
 * The active indicator — Compose's `Indicator`: a pill whose **width grows
 * from the center** (0 → 100%) while its opacity follows, on the default
 * spatial spring. MD3: "the active indicator expands from the center of the
 * icon … only on one axis". Width (not `scale`) keeps the pill's round caps
 * undistorted mid-flight. In forced colors it becomes a `Highlight` outline.
 */
export const INDICATOR =
  "absolute inset-y-0 inset-x-0 mx-auto w-0 rounded-[inherit] bg-[var(--_ni-ind,var(--md-sys-color-secondary-container))] opacity-0 [transition:width_var(--_nv-sd)_var(--_nv-spatial),opacity_var(--_nv-sd)_var(--_nv-spatial),background-color_var(--_nv-ed)_var(--_nv-effects)] group-data-[selected]/nav-item:w-full group-data-[selected]/nav-item:opacity-100 forced-colors:border-2 forced-colors:border-solid forced-colors:border-[Highlight]";

/** The ripple layer, clipped to the track's pill. */
export const RIPPLE = "z-0";

/**
 * The 24dp icon slot. Selected icons switch to `--_ni-icon-on` and, for
 * Material Symbols **font** icons, animate the `FILL` axis 0 → 1 (MD3: "the
 * icon becomes filled"; SVG icons swap via `selectedIcon`).
 */
export const ICON =
  "relative flex size-6 shrink-0 items-center justify-center text-[color:var(--_ni-icon,var(--md-sys-color-on-surface-variant))] [font-variation-settings:'FILL'_0] [transition:color_var(--_nv-ed)_var(--_nv-effects),font-variation-settings_var(--_nv-ed)_var(--_nv-effects)] group-data-[selected]/nav-item:text-[color:var(--_ni-icon-on,var(--md-sys-color-on-secondary-container))] group-data-[selected]/nav-item:[font-variation-settings:'FILL'_1] group-aria-disabled/nav-item:opacity-[0.38] group-disabled/nav-item:opacity-[0.38] [&_svg]:size-6 [&_svg]:shrink-0 [&_svg]:pointer-events-none forced-colors:text-[CanvasText] forced-colors:group-data-[selected]/nav-item:text-[Highlight]";

/**
 * The icon badge's wrapper: covers the icon box (the badge's positioning
 * context) and fades with the "collapsed look" (`--_ni-ib-o`, on the top
 * label's timing) — an expanded rail moves the badge beside the label.
 */
export const ICON_BADGE =
  "pointer-events-none absolute inset-0 opacity-[var(--_ni-ib-o,1)] [transition:opacity_var(--_ni-tdur,var(--_nv-ed))_var(--_nv-effects)_var(--_ni-tdelay,0s)]";

/**
 * An inline `Badge` placed exactly like an anchored one (`Badge`'s own
 * `--_ox` / `--_oy` / `--_h` locals: leading edge `ox` in from the icon's
 * trailing edge, bottom `oy` below its top; logical, so RTL mirrors).
 */
export const ICON_BADGE_POSITION =
  "absolute top-[calc(var(--_oy)_-_var(--_h))] start-[calc(100%_-_var(--_ox))] z-[1] origin-bottom-left rtl:origin-bottom-right";

/**
 * The badge beside the label (expanded rail only: `--_ni-tb-display`), fading
 * in with the label.
 */
export const TRAILING_BADGE =
  "relative shrink-0 items-center ms-2 [display:var(--_ni-tb-display,none)] opacity-[var(--_ni-lo,0)] [transition:opacity_var(--_ni-ldur,var(--_nv-ed))_var(--_nv-effects)_var(--_ni-ldelay,0s)]";

/**
 * The **start** label (beside the icon, inside the indicator) — the item's
 * accessible text. Collapsed with `max-width: 0` (bar · vertical) or faded out
 * (rail · collapsed), never `display: none`, so its name stays readable.
 * Selected, it takes the on-indicator color (Compose
 * `selectedTextColorStartIconPosition` = `on-secondary-container`).
 */
export const LABEL =
  "relative block overflow-hidden whitespace-nowrap max-w-[var(--_ni-lmax,0px)] ms-[var(--_ni-lgap,0px)] opacity-[var(--_ni-lo,0)] [font-family:var(--_ni-sl-ff,var(--md-sys-typescale-label-medium-font,inherit))] [font-size:var(--_ni-sl-fs,var(--md-sys-typescale-label-medium-size,0.75rem))] [line-height:var(--_ni-sl-lh,var(--md-sys-typescale-label-medium-line-height,1rem))] [font-weight:var(--_ni-sl-fw,var(--md-sys-typescale-label-medium-weight,500))] [letter-spacing:var(--_ni-sl-ls,var(--md-sys-typescale-label-medium-tracking,0.03125rem))] text-[color:var(--_ni-label,var(--md-sys-color-on-surface-variant))] group-data-[selected]/nav-item:text-[color:var(--_ni-label-in,var(--md-sys-color-on-secondary-container))] group-aria-disabled/nav-item:text-[color:color-mix(in_srgb,var(--_ni-label,var(--md-sys-color-on-surface-variant))_38%,transparent)] group-disabled/nav-item:text-[color:color-mix(in_srgb,var(--_ni-label,var(--md-sys-color-on-surface-variant))_38%,transparent)] [transition:opacity_var(--_ni-ldur,var(--_nv-ed))_var(--_nv-effects)_var(--_ni-ldelay,0s),margin_var(--_nv-sd)_var(--_nv-spatial),color_var(--_nv-ed)_var(--_nv-effects)] forced-colors:text-[CanvasText]";

/**
 * The **top** label's row (below the indicator). A one-row grid whose track
 * springs `1fr` ⇄ `0fr`, so it folds away smoothly whatever the label's
 * height (wrapped or scaled text — MD3 lets labels wrap at 2× text size).
 */
export const TOP_LABEL_ROW =
  "grid grid-rows-[var(--_ni-tl-rows,1fr)] mt-[var(--_ni-tl-mt,0.25rem)] opacity-[var(--_ni-tl-o,1)] [transition:grid-template-rows_var(--_nv-sd)_var(--_nv-spatial),margin_var(--_nv-sd)_var(--_nv-spatial),opacity_var(--_ni-tdur,var(--_nv-ed))_var(--_nv-effects)_var(--_ni-tdelay,0s)]";

/**
 * The top label (decorative copy, `aria-hidden`). Selected, it takes the
 * `secondary` color (Compose `selectedTextColorTopIconPosition`).
 */
export const TOP_LABEL =
  "min-h-0 overflow-hidden px-1 text-center text-balance text-label-medium font-[family-name:var(--md-sys-typescale-label-medium-font)] text-[color:var(--_ni-label,var(--md-sys-color-on-surface-variant))] [overflow-wrap:anywhere] [transition:color_var(--_nv-ed)_var(--_nv-effects)] group-data-[selected]/nav-item:text-[color:var(--_ni-label-on,var(--md-sys-color-secondary))] group-aria-disabled/nav-item:opacity-[0.38] group-disabled/nav-item:opacity-[0.38] forced-colors:text-[CanvasText]";

/**
 * Container color roles → item locals. Each container maps its own
 * `--md-comp-nav-{bar,rail}-*` tokens onto these, so items stay generic.
 */
export const itemColors = (prefix: "nav-bar" | "nav-rail") =>
  prefix === "nav-bar" ? BAR_COLORS : RAIL_COLORS;

const BAR_COLORS =
  "[--_ni-ind:var(--md-comp-nav-bar-active-indicator-color,var(--md-sys-color-secondary-container))] [--_ni-icon:var(--md-comp-nav-bar-inactive-icon-color,var(--md-sys-color-on-surface-variant))] [--_ni-icon-on:var(--md-comp-nav-bar-active-icon-color,var(--md-sys-color-on-secondary-container))] [--_ni-label:var(--md-comp-nav-bar-inactive-label-text-color,var(--md-sys-color-on-surface-variant))] [--_ni-label-on:var(--md-comp-nav-bar-active-label-text-color,var(--md-sys-color-secondary))] [--_ni-label-in:var(--md-comp-nav-bar-active-label-text-color-inside,var(--md-sys-color-on-secondary-container))] [--_ni-state:var(--md-comp-nav-bar-inactive-state-layer-color,var(--md-sys-color-on-secondary-container))] [--_ni-state-on:var(--md-comp-nav-bar-active-state-layer-color,var(--md-sys-color-on-secondary-container))] [--_ni-focus:var(--md-comp-nav-bar-focus-color,var(--md-sys-color-secondary))] [--_ni-shape:var(--md-comp-nav-bar-active-indicator-shape,var(--md-sys-shape-corner-full,9999px))]";

const RAIL_COLORS =
  "[--_ni-ind:var(--md-comp-nav-rail-active-indicator-color,var(--md-sys-color-secondary-container))] [--_ni-icon:var(--md-comp-nav-rail-inactive-icon-color,var(--md-sys-color-on-surface-variant))] [--_ni-icon-on:var(--md-comp-nav-rail-active-icon-color,var(--md-sys-color-on-secondary-container))] [--_ni-label:var(--md-comp-nav-rail-inactive-label-text-color,var(--md-sys-color-on-surface-variant))] [--_ni-label-on:var(--md-comp-nav-rail-active-label-text-color,var(--md-sys-color-secondary))] [--_ni-label-in:var(--md-comp-nav-rail-active-label-text-color-inside,var(--md-sys-color-on-secondary-container))] [--_ni-state:var(--md-comp-nav-rail-inactive-state-layer-color,var(--md-sys-color-on-secondary-container))] [--_ni-state-on:var(--md-comp-nav-rail-active-state-layer-color,var(--md-sys-color-on-secondary-container))] [--_ni-focus:var(--md-comp-nav-rail-focus-color,var(--md-sys-color-secondary))] [--_ni-shape:var(--md-comp-nav-rail-active-indicator-shape,var(--md-sys-shape-corner-full,9999px))]";

/**
 * MD3 window size classes, mobile-first: `compact` (< 600px, the base),
 * `medium` (≥ 600px), `expanded` (≥ 840px), `large` (≥ 1200px) and
 * `extraLarge` (≥ 1600px).
 */
export type NavigationWindowClass =
  | "compact"
  | "medium"
  | "expanded"
  | "large"
  | "extraLarge";

/**
 * A value, or one value per MD3 window size class (each applies from its
 * breakpoint up, until a larger class overrides it).
 */
export type NavigationResponsive<T> =
  | T
  | Partial<Record<NavigationWindowClass, T>>;

/** Window-class lower bounds in px (MD3: 600 / 840 / 1200 / 1600dp). */
export const WINDOW_CLASS_MIN: Record<NavigationWindowClass, number> = {
  compact: 0,
  medium: 600,
  expanded: 840,
  large: 1200,
  extraLarge: 1600,
};

export const WINDOW_CLASSES: NavigationWindowClass[] = [
  "compact",
  "medium",
  "expanded",
  "large",
  "extraLarge",
];

export const isResponsiveObject = <T>(
  value: NavigationResponsive<T> | undefined,
): value is Partial<Record<NavigationWindowClass, T>> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
