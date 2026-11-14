import { cva } from "class-variance-authority";

import {
  CONTAINER,
  DENSITY,
  INSTANT,
  LAYER,
  LAYER_BASIC,
  LAYER_FULL_SCREEN,
  MOTION,
  POSITION,
  SCRIM,
  SURFACE_BASIC,
  SURFACE_FROM_BELOW,
  SURFACE_FULL_SCREEN,
} from "../config";

/**
 * The native `<dialog>` layer: top layer, viewport-sized, transparent; lays
 * the surface out (`position`) inside its 24dp / 56dp margin. Carries the
 * motion locals and `data-state` every part animates from.
 */
export const dialogLayerVariants = cva(`${LAYER} ${MOTION}`, {
  variants: {
    layout: { basic: LAYER_BASIC, "full-screen": LAYER_FULL_SCREEN },
    position: POSITION,
    instant: { true: INSTANT, false: "" },
  },
  compoundVariants: [
    // A full-screen dialog has nowhere to be placed.
    { layout: "full-screen", class: "items-stretch justify-stretch" },
  ],
  defaultVariants: { layout: "basic", position: "center", instant: false },
});

/** The 32% scrim behind a basic dialog (hidden behind a full-screen one). */
export const dialogScrimVariants = cva(SCRIM, {
  variants: {
    layout: { basic: "", "full-screen": "hidden" },
  },
  defaultVariants: { layout: "basic" },
});

/**
 * The dialog **surface**: the painted container (basic: 28dp corners,
 * surface-container-high, elevation 3, 280–560dp; full-screen: the whole
 * screen in `surface`) and its density locals.
 */
export const dialogSurfaceVariants = cva("", {
  variants: {
    layout: { basic: SURFACE_BASIC, "full-screen": SURFACE_FULL_SCREEN },
    density: DENSITY,
    fromBelow: { true: "", false: "" },
  },
  compoundVariants: [
    { layout: "basic", fromBelow: true, class: SURFACE_FROM_BELOW },
  ],
  defaultVariants: { layout: "basic", density: "default", fromBelow: false },
});

/** The inner column that clips the parts and fades them in. */
export const dialogContainerVariants = cva(CONTAINER);

/**
 * MD3 hero **icon**: 24dp in `secondary`, centered above the headline with
 * 16dp below it (which also centers the headline).
 */
export const dialogIconVariants = cva(
  "pb-4 flex shrink-0 justify-center px-[var(--_dl-pad)] pt-[var(--_dl-pad)] text-[color:var(--md-comp-dialog-icon-color,var(--md-sys-color-secondary))] [&_svg]:size-[var(--md-comp-dialog-icon-size,1.5rem)] [&_svg]:shrink-0",
);

/**
 * The **headline**. Basic: `headline-small` in `on-surface`, 24dp padding,
 * 16dp to the body, centered under an icon, kept clear of a corner ✕;
 * compact density uses Compose's 20 / 26. In a full-screen header:
 * `title-large`, one line, truncated (MD3: put long titles in the content).
 */
export const dialogHeadlineVariants = cva(
  "m-0 [overflow-wrap:anywhere] text-[color:var(--md-comp-dialog-headline-color,var(--md-sys-color-on-surface))]",
  {
    variants: {
      placement: {
        surface:
          "pb-4 group-has-[[data-slot=dialog-close-button]]/dialog-surface:pe-16 [[data-slot=dialog-icon]~&]:pt-0 shrink-0 px-[var(--_dl-pad)] pt-[var(--_dl-pad)] font-[family-name:var(--md-sys-typescale-headline-small-font)] text-headline-small group-has-[[data-slot=dialog-icon]]/dialog-surface:text-center group-data-[density=compact]/dialog-surface:text-[1.25rem] group-data-[density=compact]/dialog-surface:leading-[1.625rem]",
        "basic-header":
          "min-w-0 flex-1 font-[family-name:var(--md-sys-typescale-headline-small-font)] text-headline-small group-data-[density=compact]/dialog-surface:text-[1.25rem] group-data-[density=compact]/dialog-surface:leading-[1.625rem]",
        "full-screen-header":
          "min-w-0 flex-1 truncate font-[family-name:var(--md-sys-typescale-title-large-font)] text-title-large text-[color:var(--md-comp-dialog-full-screen-headline-color,var(--md-sys-color-on-surface))]",
      },
    },
    defaultVariants: { placement: "surface" },
  },
);

/**
 * The full-screen **header** (MD3: header region with the close affordance,
 * headline and confirming text button): 56dp, `surface`, turning
 * `surface-container` once the content scrolls beneath it. In a basic
 * layout (an `adaptive` dialog on a wide window) it's a padded headline row.
 */
export const dialogHeaderVariants = cva("gap-2 flex shrink-0", {
  variants: {
    layout: {
      basic:
        "pb-4 [&>[data-slot=dialog-close-button]]:-me-2 [&>[data-slot=dialog-close-button]]:-mt-1 items-start px-[var(--_dl-pad)] pt-[var(--_dl-pad)]",
      "full-screen":
        "ps-2 pe-3 relative z-[1] h-[var(--md-comp-dialog-full-screen-header-height,3.5rem)] items-center bg-[var(--md-comp-dialog-full-screen-header-container-color,var(--md-sys-color-surface))] [transition:background-color_var(--_dl-fd)_var(--_dl-fx)] group-has-[[data-overflow-top]]/dialog-surface:bg-[var(--md-comp-dialog-full-screen-header-on-scroll-container-color,var(--md-sys-color-surface-container))]",
    },
  },
  defaultVariants: { layout: "basic" },
});

/**
 * The body's non-scrolling **wrapper** (holds the dividers). Its locals pick
 * the scroller's padding: 24dp at the top unless a headline / header comes
 * first (16dp below the headline is the headline's own; 8dp below a full-
 * screen header), and 24dp (compact 16dp) above actions.
 */
export const dialogBodyWrapperVariants = cva(
  "group/dialog-body min-h-0 relative flex flex-1 flex-col [--_dl-bb:var(--_dl-pad)] [--_dl-bt:var(--_dl-pad)] has-[~[data-slot=dialog-actions]]:[--_dl-bb:var(--_dl-gap)] [[data-slot=dialog-headline]~&]:[--_dl-bt:0px]",
  {
    variants: {
      layout: {
        basic: "[[data-slot=dialog-header]~&]:[--_dl-bt:0px]",
        "full-screen": "[[data-slot=dialog-header]~&]:[--_dl-bt:0.5rem]",
      },
    },
    defaultVariants: { layout: "basic" },
  },
);

/** The scrolling content region (`body-medium`, on-surface-variant). */
export const dialogBodyVariants = cva(
  "min-h-0 flex-1 overflow-y-auto overscroll-contain px-[var(--_dl-pad)] pt-[var(--_dl-bt)] pb-[var(--_dl-bb)] font-[family-name:var(--md-sys-typescale-body-medium-font)] text-body-medium text-[color:var(--md-comp-dialog-supporting-text-color,var(--md-sys-color-on-surface-variant))] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--md-sys-color-secondary)]",
);

/**
 * A scroll **divider** (MD3 "Divider (optional)"): pinned to the body's top
 * or bottom edge, shown while content is scrolled away beneath it.
 */
export const dialogDividerVariants = cva(
  "inset-x-0 pointer-events-none absolute z-[1] [transition:opacity_var(--_dl-fd)_var(--_dl-fx)]",
  {
    variants: {
      edge: { top: "top-0", bottom: "bottom-0" },
      mode: { auto: "opacity-0", always: "opacity-100" },
    },
    compoundVariants: [
      {
        edge: "top",
        mode: "auto",
        class: "group-data-[overflow-top]/dialog-body:opacity-100",
      },
      {
        edge: "bottom",
        mode: "auto",
        class: "group-data-[overflow-bottom]/dialog-body:opacity-100",
      },
    ],
    defaultVariants: { edge: "top", mode: "auto" },
  },
);

/** MD3 supporting text: `body-medium` in `on-surface-variant`. */
export const dialogSupportingTextVariants = cva(
  "m-0 [[data-slot=dialog-supporting-text]+&]:mt-4 font-[family-name:var(--md-sys-typescale-body-medium-font)] text-body-medium text-[color:var(--md-comp-dialog-supporting-text-color,var(--md-sys-color-on-surface-variant))]",
);

/**
 * The **actions** row: 8dp apart, trailing-aligned, 24dp padding; fades in
 * last. `auto` wraps in reverse, so once the buttons don't fit the
 * confirming one (last in DOM, end of the row) ends up **on top** — MD3's
 * stacked buttons, exactly Compose's flipped `FlowRow`. Full-screen: MD3's
 * 56dp bottom action bar.
 */
export const dialogActionsVariants = cva(
  "gap-2 flex shrink-0 [--_dl-cd:var(--_dl-ad)] [--_dl-cdl:var(--_dl-adl)]",
  {
    variants: {
      layout: {
        auto: "flex-wrap-reverse items-center",
        row: "flex-nowrap items-center",
        stacked: "flex-col-reverse",
      },
      justify: {
        end: "",
        start: "",
        center: "",
        between: "",
        stretch: "",
      },
      surface: {
        basic:
          "[[data-slot=dialog-headline]+&]:pt-2 [[data-slot=dialog-header]+&]:pt-2 px-[var(--_dl-pad)] pb-[var(--_dl-pad)] first:pt-[var(--_dl-pad)]",
        "full-screen":
          "py-2 min-h-[var(--md-comp-dialog-full-screen-action-bar-height,3.5rem)] bg-[var(--md-comp-dialog-full-screen-action-bar-container-color,var(--md-sys-color-surface))] px-[var(--_dl-pad)]",
      },
    },
    compoundVariants: [
      { layout: ["auto", "row"], justify: "end", class: "justify-end" },
      { layout: ["auto", "row"], justify: "start", class: "justify-start" },
      { layout: ["auto", "row"], justify: "center", class: "justify-center" },
      { layout: ["auto", "row"], justify: "between", class: "justify-between" },
      {
        layout: ["auto", "row"],
        justify: "stretch",
        class: "[&>*]:flex-1",
      },
      { layout: "stacked", justify: "end", class: "items-end" },
      { layout: "stacked", justify: "start", class: "items-start" },
      { layout: "stacked", justify: "center", class: "items-center" },
      { layout: "stacked", justify: "between", class: "items-end" },
      { layout: "stacked", justify: "stretch", class: "items-stretch" },
    ],
    defaultVariants: { layout: "auto", justify: "end", surface: "basic" },
  },
);

/**
 * The ✕ **close button**: in a basic dialog's top-end corner, its 24dp glyph
 * aligned with the 24dp content edge and centered on the headline's first
 * line; in a header, inline (full-screen: `on-surface`, MD3's "only
 * navigation option in the app bar").
 */
export const dialogCloseButtonVariants = cva("[&_svg]:size-6 shrink-0", {
  variants: {
    placement: {
      corner:
        "absolute end-[calc(var(--_dl-pad)_-_0.5rem)] top-[calc(var(--_dl-pad)_-_0.25rem)] z-[2]",
      header: "",
      "full-screen-header":
        "text-[color:var(--md-comp-dialog-full-screen-header-icon-color,var(--md-sys-color-on-surface))]",
    },
  },
  defaultVariants: { placement: "corner" },
});
