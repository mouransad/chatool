import { cva } from "class-variance-authority";

import { FAST_SPATIAL } from "../../selection/config";

export const paginationVariants = cva(
  `min-w-0 @container/chatool-pagination w-full ${FAST_SPATIAL}`,
  {
    variants: {
      variant: {
        connected:
          "[--pagination-gap:0.125rem] [--pagination-inner-radius:var(--md-sys-shape-corner-small)] [--pagination-page-color:var(--md-sys-color-surface-container-high)]",
        standard:
          "[--pagination-gap:0.5rem] [--pagination-page-color:transparent]",
      },
      size: {
        xs: "text-label-large [--pagination-height:2rem] [--pagination-icon:1.25rem] [--pagination-round:1rem]",
        s: "text-label-large [--pagination-height:2.5rem] [--pagination-icon:1.25rem] [--pagination-round:1.25rem]",
        m: "text-title-medium [--pagination-height:3.5rem] [--pagination-icon:1.5rem] [--pagination-round:1.75rem]",
      },
    },
    defaultVariants: { variant: "connected", size: "s" },
  },
);

export const PAGINATION_LIST =
  "flex flex-wrap items-center gap-[var(--md-comp-pagination-gap,var(--pagination-gap))]";

export const PAGINATION_CONTROL =
  "group/pagination-control relative inline-flex min-h-[max(3rem,var(--pagination-height))] min-w-[max(3rem,var(--pagination-height))] cursor-pointer items-center justify-center align-top font-medium whitespace-nowrap outline-none focus-visible:z-10 aria-disabled:cursor-default [&:active:not([aria-disabled=true])]:[--pagination-radius:var(--md-sys-shape-corner-extra-small)]";

export const PAGINATION_INDICATOR = [
  "relative isolate inline-flex min-h-(--pagination-height) w-full items-center justify-center px-2 tabular-nums",
  "rounded-ss-[var(--pagination-radius,var(--pagination-current-radius,var(--pagination-start,var(--pagination-round))))] rounded-se-[var(--pagination-radius,var(--pagination-current-radius,var(--pagination-end,var(--pagination-round))))] rounded-es-[var(--pagination-radius,var(--pagination-current-radius,var(--pagination-start,var(--pagination-round))))] rounded-ee-[var(--pagination-radius,var(--pagination-current-radius,var(--pagination-end,var(--pagination-round))))]",
  "data-[join-start]:[--pagination-start:var(--pagination-inner-radius)] data-[join-end]:[--pagination-end:var(--pagination-inner-radius)]",
  "bg-[var(--pagination-bg)] text-[color:var(--pagination-fg)] [--_state:var(--pagination-fg)]",
  "[--pagination-bg:var(--pagination-direction-bg,var(--md-comp-pagination-page-color,var(--pagination-page-color)))] [--pagination-fg:var(--pagination-direction-fg,var(--md-comp-pagination-on-page-color,var(--md-sys-color-on-surface)))]",
  "group-aria-[current=page]/pagination-control:[--pagination-bg:var(--md-comp-pagination-current-color,var(--md-sys-color-primary))] group-aria-[current=page]/pagination-control:[--pagination-fg:var(--md-comp-pagination-on-current-color,var(--md-sys-color-on-primary))]",
  "group-aria-[current=page]/pagination-control:[--pagination-current-radius:var(--md-comp-pagination-current-radius,var(--md-sys-shape-corner-medium))]",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current before:opacity-0 before:transition-opacity",
  "group-hover/pagination-control:before:opacity-[var(--md-sys-state-hover-opacity)] group-focus-visible/pagination-control:before:opacity-[var(--md-sys-state-focus-opacity)] group-active/pagination-control:before:opacity-[var(--md-sys-state-pressed-opacity)] group-aria-disabled/pagination-control:before:hidden",
  "group-data-[muted]/pagination-control:opacity-[0.38]",
  "group-focus-visible/pagination-control:outline-2 group-focus-visible/pagination-control:outline-offset-2 group-focus-visible/pagination-control:outline-[color:var(--md-comp-pagination-focus-color,var(--md-sys-color-secondary))]",
  "[transition:border-radius_348ms_var(--md-comp-pagination-spatial-easing,var(--_spatial-fast)),background-color_var(--md-sys-motion-duration-short4)_var(--md-sys-motion-easing-standard),color_var(--md-sys-motion-duration-short4)_var(--md-sys-motion-easing-standard)] motion-reduce:transition-none motion-reduce:before:transition-none",
  "forced-colors:group-aria-[current=page]/pagination-control:forced-color-adjust-none forced-colors:group-aria-[current=page]/pagination-control:[--pagination-bg:Highlight] forced-colors:group-aria-[current=page]/pagination-control:[--pagination-fg:HighlightText] forced-colors:group-focus-visible/pagination-control:outline-[color:Highlight]",
].join(" ");

export const PAGINATION_DIRECTION =
  "w-(--pagination-height) px-0 [--pagination-direction-bg:var(--md-comp-pagination-direction-color,var(--md-sys-color-secondary-container))] [--pagination-direction-fg:var(--md-comp-pagination-on-direction-color,var(--md-sys-color-on-secondary-container))] [&_svg]:size-(--pagination-icon) [&_svg]:rtl:rotate-180";
