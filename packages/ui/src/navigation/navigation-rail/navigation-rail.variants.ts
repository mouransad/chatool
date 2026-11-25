import { cva } from "class-variance-authority";

import { MOTION, itemColors } from "../config";

/*
 * MD3 Expressive **navigation rail** (Compose `WideNavigationRail` /
 * `ModalWideNavigationRail`; the 80dp baseline rail is no longer
 * recommended):
 *
 * - **collapsed** — 96dp wide, `surface`, 44dp top space, items 64dp tall
 *   with 4dp between them (6dp padding, a 56 × 32dp indicator, the
 *   label-medium label 4dp below);
 * - **expanded** — 220–360dp wide (fits the widest item), items 56dp tall
 *   with no gap: a 56dp-tall indicator that hugs icon + 8dp + label-large
 *   label, starting 20dp in;
 * - **modal** expanded — over the content with a 32% `scrim`,
 *   `surface-container`, `corner-large`, level 2, opening on the fast
 *   spatial spring;
 * - **header** — menu button (48dp row) + 12dp + FAB, then ≥ 40dp before the
 *   first item (spec art: first item at 200dp with both).
 *
 * The layout box (`data-slot="nav-rail"`) holds every local, so the `<nav>`,
 * its header, items and sections all inherit them; the client root flips
 * `data-expanded` / `data-open` / `data-modal` / `data-hidden` on it and CSS
 * does the rest.
 */

/** Collapsed: the base item locals. */
const COLLAPSED =
  "[--_ni-pt:0.375rem] [--_ni-pb:0.375rem] [--_ni-min-h:4rem] [--_ni-fh:2rem] [--_ni-tw:3.5rem] [--_ni-fw:max-content] [--_ni-lmax:none] [--_ni-lgap:0.5rem] [--_ni-lo:0] [--_ni-ldelay:0s] [--_ni-ldur:100ms] [--_ni-tl-rows:1fr] [--_ni-tl-mt:0.25rem] [--_ni-tl-o:1] [--_ni-tdelay:80ms] [--_ni-tdur:var(--_nv-ed)] [--_ni-ms:calc((var(--_nr-cw)_-_3.5rem)_/_2)] [--_ni-me:auto] [--_ni-tb-display:inline-flex] [--_ni-ib-o:1] [--_nr-gap:0.25rem] [--_nr-sec-rows:0fr] [--_nr-sec-o:0] [--_nr-sec-vis:hidden] [--_nr-sec-vdelay:var(--_nv-sd)]";

/**
 * Expanded. The badge moves beside the label (MD3: "In expanded nav rails,
 * the badge should be placed next to the label text"). The label hand-over mirrors Compose's `alpha = 4(p − ½)²`: the
 * outgoing label fades fast (100ms), the incoming one after 80ms.
 */
const EXPANDED =
  "data-[expanded=true]:[--_ni-pt:0px] data-[expanded=true]:[--_ni-pb:0px] data-[expanded=true]:[--_ni-min-h:3rem] data-[expanded=true]:[--_ni-fh:3.5rem] data-[expanded=true]:[--_ni-tw:100%] data-[expanded=true]:[--_ni-lo:1] data-[expanded=true]:[--_ni-ldelay:80ms] data-[expanded=true]:[--_ni-ldur:var(--_nv-ed)] data-[expanded=true]:[--_ni-tl-rows:0fr] data-[expanded=true]:[--_ni-tl-mt:0px] data-[expanded=true]:[--_ni-tl-o:0] data-[expanded=true]:[--_ni-tdelay:0s] data-[expanded=true]:[--_ni-tdur:100ms] data-[expanded=true]:[--_ni-ms:1.25rem] data-[expanded=true]:[--_ni-ib-o:0] data-[expanded=true]:[--_nr-gap:0px] data-[expanded=true]:[--_nr-sec-rows:1fr] data-[expanded=true]:[--_nr-sec-o:1] data-[expanded=true]:[--_nr-sec-vis:visible] data-[expanded=true]:[--_nr-sec-vdelay:0s]";

/** Icon-only collapsed items: a 56 × 56dp indicator centered in 64dp. */
const ICON_ONLY =
  "data-[labels=false]:data-[expanded=false]:[--_ni-fh:3.5rem] data-[labels=false]:data-[expanded=false]:[--_ni-pt:0.25rem] data-[labels=false]:data-[expanded=false]:[--_ni-pb:0.25rem] data-[labels=false]:data-[expanded=false]:[--_ni-tl-rows:0fr] data-[labels=false]:data-[expanded=false]:[--_ni-tl-mt:0px] data-[labels=false]:data-[expanded=false]:[--_ni-tl-o:0]";

/** Width + timing locals. Modal opens on the fast spatial spring (Compose). */
const GEOMETRY =
  "[--_nr-cw:var(--md-comp-nav-rail-collapsed-container-width,6rem)] [--_nr-w:var(--_nr-cw)] data-[expanded=true]:[--_nr-w:var(--_nr-ew,var(--md-comp-nav-rail-expanded-container-width,13.75rem))] [--_nr-ease:var(--_nv-spatial)] [--_nr-dur:var(--_nv-sd)] data-[modal=true]:[--_nr-ease:var(--_nv-fast)] data-[modal=true]:[--_nr-dur:var(--_nv-fd)] data-[modal=true]:[--_nr-lw:var(--_nr-cw)] data-[modal=true]:data-[hide-on-collapse=true]:[--_nr-lw:0px] [--_nr-vdelay:0s] data-[hidden=true]:[--_nr-vdelay:var(--_nr-dur)]";

/** The modal expanded surface (`surface-container`, corner-large, level 2). */
const MODAL_OPEN =
  "data-[modal=true]:data-[open=true]:[--_nr-bg-modal:var(--md-comp-nav-rail-modal-container-color,var(--md-sys-color-surface-container))] data-[modal=true]:data-[open=true]:[--_nr-r:var(--md-comp-nav-rail-modal-container-shape,var(--md-sys-shape-corner-large,1rem))] data-[modal=true]:data-[open=true]:[--_nr-shadow:var(--md-sys-elevation-2)]";

/** Start label typescale: label-large (the expanded rail's horizontal items). */
const LABEL_TYPE =
  "[--_ni-sl-ff:var(--md-sys-typescale-label-large-font,inherit)] [--_ni-sl-fs:var(--md-sys-typescale-label-large-size,0.875rem)] [--_ni-sl-lh:var(--md-sys-typescale-label-large-line-height,1.25rem)] [--_ni-sl-fw:var(--md-sys-typescale-label-large-weight,500)] [--_ni-sl-ls:var(--md-sys-typescale-label-large-tracking,0.00625rem)]";

const LAYOUT_BASE = `group/nav-rail relative h-full shrink-0 text-on-surface w-[var(--_nr-lw,var(--_nr-w))] [transition:width_var(--_nr-dur)_var(--_nr-ease)] ${MOTION} ${itemColors("nav-rail")} ${COLLAPSED} ${EXPANDED} ${ICON_ONLY} ${GEOMETRY} ${MODAL_OPEN} ${LABEL_TYPE}`;

/** The rail's layout box — the element that occupies space in the page. */
export const navigationRailVariants = cva(LAYOUT_BASE, {
  variants: {
    color: {
      surface:
        "[--_nr-bg-base:var(--md-comp-nav-rail-container-color,var(--md-sys-color-surface))]",
      "surface-container":
        "[--_nr-bg-base:var(--md-comp-nav-rail-container-color,var(--md-sys-color-surface-container))]",
      transparent: "[--_nr-bg-base:transparent]",
    },
    indicator: {
      hug: "",
      fill: "data-[expanded=true]:[--_ni-fw:calc(100%_-_2.5rem)]",
    },
    elevated: {
      true: "[--_nr-shadow-base:var(--md-sys-elevation-1)]",
      false: "",
    },
  },
  defaultVariants: { color: "surface", indicator: "hug", elevated: false },
});

/**
 * The layer: the `<nav>`'s positioning box. In place it fills the layout box;
 * for a modal expansion the root promotes it to the browser's **top layer**
 * (`popover="manual"` + `showPopover()`), where it covers the viewport — the
 * scrim fills it and the `<nav>` is pinned where the rail was. The popover
 * UA styles are reset so both states look the same.
 */
export const NAVIGATION_RAIL_LAYER =
  "absolute inset-0 m-0 h-auto w-auto max-h-none max-w-none overflow-visible border-0 bg-transparent p-0 text-inherit [&:popover-open]:fixed";

/** MD3 scrim: `scrim` at 32% behind a modal expanded rail; press to close. */
export const NAVIGATION_RAIL_SCRIM =
  "pointer-events-none invisible absolute inset-0 bg-[var(--md-comp-nav-rail-scrim-color,var(--md-sys-color-scrim))] opacity-0 [transition:opacity_var(--_nv-ed)_var(--_nv-effects),visibility_0s_linear_var(--_nv-ed)] group-data-[open=true]/nav-rail:pointer-events-auto group-data-[open=true]/nav-rail:visible group-data-[open=true]/nav-rail:opacity-[var(--md-comp-nav-rail-scrim-opacity,0.32)] group-data-[open=true]/nav-rail:[transition:opacity_var(--_nv-ed)_var(--_nv-effects)]";

const NAV_BASE =
  "absolute inset-y-0 start-0 grid w-[var(--_nr-w)] grid-cols-[minmax(0,1fr)] overflow-x-clip overflow-y-auto overscroll-contain pt-[var(--md-comp-nav-rail-top-space,2.75rem)] pb-[var(--md-comp-nav-rail-bottom-space,1.25rem)] bg-[var(--_nr-bg-modal,var(--_nr-bg-base))] rounded-[var(--_nr-r,0px)] shadow-[var(--_nr-shadow,var(--_nr-shadow-base,none))] outline-none [scrollbar-width:thin] [scrollbar-color:var(--md-sys-color-outline-variant)_transparent] [transition:width_var(--_nr-dur)_var(--_nr-ease),translate_var(--_nr-dur)_var(--_nr-ease),background-color_var(--_nv-ed)_var(--_nv-effects),border-radius_var(--_nv-ed)_var(--_nv-effects),box-shadow_var(--_nv-ed)_var(--_nv-effects),visibility_0s_linear_var(--_nr-vdelay)] group-data-[hidden=true]/nav-rail:invisible group-data-[hidden=true]/nav-rail:-translate-x-full rtl:group-data-[hidden=true]/nav-rail:translate-x-full forced-colors:border-e forced-colors:border-solid forced-colors:border-[CanvasText]";

/** The `<nav>` surface. */
export const navigationRailNavVariants = cva(NAV_BASE, {
  variants: {
    arrangement: {
      top: "grid-rows-[auto_1fr]",
      center: "grid-rows-[1fr_auto_1fr]",
      bottom: "grid-rows-[auto_1fr]",
    },
    divider: {
      true: "border-e border-solid border-[color:var(--md-comp-nav-rail-divider-color,var(--md-sys-color-outline-variant))]",
      false: "",
    },
  },
  defaultVariants: { arrangement: "top", divider: false },
});

/** The header: menu button row, 12dp, FAB; ≥ 40dp before the items. */
export const NAVIGATION_RAIL_HEADER =
  "row-start-1 flex min-w-0 flex-col items-start gap-3 self-start pb-[var(--md-comp-nav-rail-header-space,2.5rem)]";

/** The item list, placed by `arrangement`. */
export const navigationRailListVariants = cva(
  "m-0 min-w-0 p-0 row-start-2 flex list-none flex-col gap-[var(--_nr-gap)] [transition:gap_var(--_nv-sd)_var(--_nv-spatial)]",
  {
    variants: {
      arrangement: {
        top: "self-start",
        center: "self-center",
        bottom: "self-end",
      },
    },
    defaultVariants: { arrangement: "top" },
  },
);

/** A rail item's `<li>`. */
export const NAVIGATION_RAIL_ITEM = "w-full";

/**
 * A section (`<li>`): its row folds `1fr` ⇄ `0fr` with the rail (an
 * `expanded` section) and turns `visibility: hidden` once collapsed, so its
 * links leave the Tab order and the accessibility tree.
 */
export const navigationRailSectionVariants = cva(
  "grid list-none [transition:grid-template-rows_var(--_nv-sd)_var(--_nv-spatial),opacity_var(--_nv-ed)_var(--_nv-effects),visibility_0s_linear_var(--_nr-sec-vdelay)]",
  {
    variants: {
      visibility: {
        expanded:
          "[visibility:var(--_nr-sec-vis,visible)] grid-rows-[var(--_nr-sec-rows,1fr)] opacity-[var(--_nr-sec-o,1)]",
        always: "grid-rows-[1fr]",
      },
    },
    defaultVariants: { visibility: "expanded" },
  },
);

/** The section's clipping body. */
export const NAVIGATION_RAIL_SECTION_BODY =
  "flex min-h-0 flex-col overflow-hidden";

/**
 * The section header ("Section Header" in the spec art): 12dp above, 8dp
 * below, aligned with the icons (36dp in), title-small `on-surface-variant`.
 * In an `always` section it folds away while collapsed.
 */
export const NAVIGATION_RAIL_SECTION_HEADER =
  "grid grid-rows-[var(--_nr-sec-rows,1fr)] opacity-[var(--_nr-sec-o,1)] [transition:grid-template-rows_var(--_nv-sd)_var(--_nv-spatial),opacity_var(--_nv-ed)_var(--_nv-effects)]";

export const NAVIGATION_RAIL_SECTION_LABEL =
  "min-h-0 overflow-hidden whitespace-nowrap ps-[calc((var(--_nr-cw,6rem)_-_3.5rem)_/_2_+_1rem)] pe-4 pt-3 pb-2 text-title-small font-[family-name:var(--md-sys-typescale-title-small-font)] text-[color:var(--md-comp-nav-rail-section-header-color,var(--md-sys-color-on-surface-variant))]";

/** The section's own item list. */
export const NAVIGATION_RAIL_SECTION_LIST =
  "m-0 flex list-none flex-col p-0 gap-[var(--_nr-gap)] [transition:gap_var(--_nv-sd)_var(--_nv-spatial)]";

/**
 * The rail FAB: a 56dp FAB, flat (MD3: "when nested … the FAB's resting
 * elevation should be level 0"), at 20dp — centered while collapsed and in
 * place while expanded. Collapsed, it re-sets `Fab`'s own collapse locals
 * (`--_pi` square padding, `--chatool-fab-expansion` 0, label width / opacity 0), so
 * the extended FAB folds on the FAB's spring exactly like `expanded={false}`.
 */
export const NAVIGATION_RAIL_FAB =
  "ms-[calc((var(--_nr-cw,6rem)_-_3.5rem)_/_2)] group-data-[expanded=false]/nav-rail:[--_pi:calc((var(--_h)_-_var(--_ic))_/_2)] group-data-[expanded=false]/nav-rail:[--chatool-fab-expansion:0] group-data-[expanded=false]/nav-rail:[--_lw:0px] group-data-[expanded=false]/nav-rail:[--_lo:0]";
