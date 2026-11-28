import { cva } from "class-variance-authority";

import { MOTION } from "../config";

// Reuse Expressive List spring curves. The tree adds hierarchy, touch sizing,
// and a row-local focus indicator because a treeitem contains its child group.
export const treeViewVariants = cva(
  [
    MOTION,
    "m-0 min-w-0 p-0 flex list-none flex-col gap-[var(--tree-gap)]",
    "[--tree-indent:var(--md-comp-tree-view-indent,2rem)] [--tree-max-indent:var(--md-comp-tree-view-max-indent,min(40%,max(0px,calc(100%_-_12rem))))] [--tree-toggle-size:var(--md-comp-tree-view-disclosure-target-size,3rem)] [@media(any-pointer:coarse)]:[--tree-touch-height:3rem]",
    "[--tree-effects:var(--md-comp-tree-view-effects-duration,var(--_li-fd))_var(--md-comp-tree-view-effects-easing,var(--_li-fx))] [--tree-spatial:var(--md-comp-tree-view-spatial-duration,var(--_li-sd))_var(--md-comp-tree-view-spatial-easing,var(--_li-spatial))] motion-reduce:[--tree-effects:0s] motion-reduce:[--tree-spatial:0s]",
  ],
  {
    variants: {
      variant: {
        standard: "[--tree-gap:0px] [--tree-rest-color:transparent]",
        segmented:
          "[--tree-gap:var(--md-comp-tree-view-segmented-gap,0.125rem)] [--tree-outer-radius:var(--md-comp-tree-view-outer-shape,var(--md-sys-shape-corner-large,1rem))] [--tree-rest-color:var(--md-sys-color-surface-container)]",
      },
      density: {
        comfortable:
          "[--tree-row-height:3.5rem] [--tree-row-padding:0.5rem] [--tree-supporting-height:4.5rem]",
        compact:
          "[--tree-row-height:2.5rem] [--tree-row-padding:0.25rem] [--tree-supporting-height:3.5rem]",
      },
    },
    defaultVariants: { variant: "segmented", density: "comfortable" },
  },
);

export const TREE_ITEM =
  "m-0 list-none outline-none [--tree-offset:min(calc(var(--tree-depth)_*_var(--tree-indent)),var(--tree-max-indent))]";

export const TREE_GROUP =
  "relative m-0 mt-[var(--tree-gap)] flex min-w-0 list-none flex-col gap-[var(--tree-gap)] p-0 motion-safe:starting:opacity-0 [transition:opacity_var(--tree-effects)]";

export const TREE_GUIDE =
  "before:pointer-events-none before:absolute before:inset-y-1 before:start-[calc(var(--tree-offset)_+_var(--tree-toggle-size)_/_2)] before:border-s before:border-[color:var(--md-comp-tree-view-guide-color,var(--md-sys-color-outline-variant))] forced-colors:before:border-[color:GrayText]";

export const TREE_ROW = [
  "relative isolate ms-[var(--tree-offset)] flex min-w-0 items-center gap-2 pe-4 text-start text-body-large [-webkit-tap-highlight-color:transparent]",
  "min-h-[max(var(--tree-touch-height,0px),var(--md-comp-tree-view-row-height,var(--tree-row-height)))] data-supporting:min-h-[max(var(--tree-touch-height,0px),var(--md-comp-tree-view-supporting-row-height,var(--tree-supporting-height)))]",
  // Only the row itself inherits interaction. An open item must never paint
  // hover or keyboard focus around all of its descendants.
  "[--tree-inner-radius:var(--md-comp-tree-view-inner-shape,var(--md-sys-shape-corner-extra-small,0.25rem))] [--tree-hover-radius:var(--md-comp-tree-view-hover-shape,var(--md-sys-shape-corner-medium,0.75rem))] [--tree-active-radius:var(--md-comp-tree-view-active-shape,var(--md-sys-shape-corner-large,1rem))]",
  "data-first:[--tree-top-radius:var(--tree-outer-radius)] data-last:[--tree-bottom-radius:var(--tree-outer-radius)] [--tree-radius:var(--tree-pressed-radius,var(--tree-selected-radius,var(--tree-focus-radius,var(--tree-hovered-radius))))]",
  "rounded-t-[var(--tree-radius,var(--tree-top-radius,var(--tree-inner-radius)))] rounded-b-[var(--tree-radius,var(--tree-bottom-radius,var(--tree-inner-radius)))]",
  "bg-[var(--tree-disabled-fill,var(--tree-fill,var(--md-comp-tree-view-container-color,var(--tree-rest-color))))] text-[color:var(--tree-disabled-ink,var(--tree-ink,var(--md-comp-tree-view-label-color,var(--md-sys-color-on-surface))))]",
  "data-selected:[--tree-fill:var(--md-comp-tree-view-selected-container-color,var(--md-sys-color-secondary-container))] data-selected:[--tree-ink:var(--md-comp-tree-view-selected-label-color,var(--md-sys-color-on-secondary-container))] data-selected:[--tree-selected-radius:var(--tree-active-radius)]",
  "data-disabled:[--tree-disabled-ink:color-mix(in_srgb,var(--md-sys-color-on-surface)_var(--md-comp-tree-view-disabled-opacity,38%),transparent)] [&[data-disabled][data-selected]]:[--tree-disabled-fill:color-mix(in_srgb,var(--md-sys-color-on-surface)_8%,transparent)] forced-colors:data-disabled:[--tree-disabled-ink:GrayText] data-interactive:cursor-pointer data-interactive:hover:[--tree-hovered-radius:var(--tree-hover-radius)] data-interactive:active:[--tree-pressed-radius:var(--tree-active-radius)]",
  "[[data-slot=tree-view-item]:focus-visible>&]:[--tree-focus-radius:var(--tree-active-radius)] [[data-slot=tree-view-item]:focus-visible>&]:z-10 [[data-slot=tree-view-item]:focus-visible>&]:outline-solid [[data-slot=tree-view-item]:focus-visible>&]:outline-3 [[data-slot=tree-view-item]:focus-visible>&]:-outline-offset-3 [[data-slot=tree-view-item]:focus-visible>&]:outline-[color:var(--md-comp-tree-view-focus-color,var(--md-sys-color-secondary))]",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current before:opacity-[var(--tree-pressed-opacity,var(--tree-focus-opacity,var(--tree-hover-opacity,0)))]",
  "data-interactive:hover:[--tree-hover-opacity:var(--md-sys-state-hover-opacity,0.08)] data-interactive:active:[--tree-pressed-opacity:var(--md-sys-state-pressed-opacity,0.1)] [[data-slot=tree-view-item]:focus-visible>&:not([data-disabled])]:[--tree-focus-opacity:var(--md-sys-state-focus-opacity,0.1)]",
  "before:[transition:opacity_137ms_var(--_li-fxf)] motion-reduce:before:transition-none [transition:border-radius_var(--tree-spatial),background-color_var(--tree-effects),color_var(--tree-effects)]",
  "data-current:after:pointer-events-none data-current:after:absolute data-current:after:[inset-block-start:25%] data-current:after:start-0 data-current:after:h-1/2 data-current:after:w-1 data-current:after:rounded-full data-current:after:bg-primary forced-colors:data-current:after:border-s-2 forced-colors:data-current:after:border-[color:Highlight]",
  "forced-colors:data-selected:outline-1 forced-colors:data-selected:-outline-offset-1 forced-colors:data-selected:outline-solid forced-colors:data-selected:outline-[color:Highlight] forced-colors:[[data-slot=tree-view-item]:focus-visible>&]:outline-3 forced-colors:[[data-slot=tree-view-item]:focus-visible>&]:outline-[color:CanvasText]",
].join(" ");

export const TREE_DISCLOSURE_TARGET =
  "flex w-[var(--tree-toggle-size)] shrink-0 self-stretch items-center justify-center";

export const TREE_DISCLOSURE =
  "grid size-7 place-items-center rounded-full bg-[var(--md-comp-tree-view-disclosure-color,var(--md-sys-color-surface-container-high))] [transition:background-color_var(--tree-effects)] data-expanded:bg-[var(--md-comp-tree-view-expanded-disclosure-color,var(--md-sys-color-surface-container-highest))]";

export const TREE_CHEVRON =
  "size-5 shrink-0 rtl:-rotate-180 data-expanded:rotate-90 rtl:data-expanded:-rotate-270 [transition:rotate_var(--tree-spatial)]";

export const TREE_SELECTION_INDICATOR =
  "grid size-5 shrink-0 place-items-center rounded-(--md-sys-shape-corner-extra-small) border-2 border-current text-on-surface-variant data-selected:border-transparent data-selected:bg-secondary data-selected:text-on-secondary data-disabled:border-current data-disabled:bg-transparent data-disabled:text-[color:var(--tree-disabled-ink)] forced-colors:data-selected:border-[color:Highlight] forced-colors:data-selected:text-[color:Highlight] [transition:background-color_var(--tree-effects),color_var(--tree-effects)]";

export const TREE_CONTENT = "min-w-0 flex-1 py-[var(--tree-row-padding)]";

export const TREE_LABEL = "block [overflow-wrap:anywhere]";

export const TREE_SUPPORTING_TEXT =
  "block text-body-medium [overflow-wrap:anywhere] text-[color:var(--tree-disabled-ink,var(--tree-ink,var(--md-comp-tree-view-supporting-text-color,var(--md-sys-color-on-surface-variant))))]";
