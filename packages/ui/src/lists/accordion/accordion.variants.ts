import { cva } from "class-variance-authority";

import { MOTION } from "../config";

export const accordionVariants = cva(
  [
    MOTION,
    "min-w-0 flex flex-col gap-[var(--md-comp-accordion-gap,var(--_ac-gap))]",
    "[--_ac-duration:var(--md-comp-accordion-spatial-duration,var(--_li-sd))] [--_ac-spatial:var(--md-comp-accordion-spatial-easing,var(--_li-spatial))] motion-reduce:[--_ac-duration:0s]",
    "[--_ac-effects-duration:var(--_li-fd)] [--_ac-effects:var(--_li-fx)] motion-reduce:[--_ac-effects-duration:0s]",
  ],
  {
    variants: {
      variant: {
        segmented:
          "[--_ac-bg:var(--md-sys-color-surface-container)] [--_ac-divider:transparent] [--_ac-edge:var(--md-comp-accordion-container-shape,var(--md-sys-shape-corner-large))] [--_ac-gap:0.125rem]",
        standard:
          "[--_ac-bg:transparent] [--_ac-divider:var(--md-comp-accordion-divider-color,var(--md-sys-color-outline-variant))] [--_ac-edge:initial] [--_ac-gap:0px]",
      },
    },
    defaultVariants: { variant: "segmented" },
  },
);

export const ITEM = [
  "group/accordion-item relative min-w-0",
  "[--_ac-inner:var(--md-comp-accordion-inner-shape,var(--md-sys-shape-corner-extra-small))]",
  "[--_ac-top:var(--_ac-inner)] [--_ac-bottom:var(--_ac-inner)] first:[--_ac-top:var(--_ac-edge,var(--_ac-inner))] last:[--_ac-bottom:var(--_ac-edge,var(--_ac-inner))]",
  "[--_ac-hover-radius:0px] [--_ac-active-radius:0px] [--_ac-radius:max(var(--_ac-hover-radius),var(--_ac-active-radius))]",
  "[@media(hover:hover)]:[&:has(>_[data-slot=accordion-header]_>_[data-slot=accordion-heading]_>_button:enabled:hover)]:[--_ac-hover-radius:var(--md-sys-shape-corner-medium)]",
  "[&:has(>_[data-slot=accordion-header]_>_[data-slot=accordion-heading]_>_button:enabled:is(:focus-visible,:active))]:[--_ac-active-radius:var(--_ac-large)] data-[state=open]:[--_ac-active-radius:var(--_ac-large)] [--_ac-large:var(--md-comp-accordion-container-shape,var(--md-sys-shape-corner-large))]",
  "rounded-t-[max(var(--_ac-top),var(--_ac-radius))] rounded-b-[max(var(--_ac-bottom),var(--_ac-radius))]",
  "bg-[var(--md-comp-accordion-container-color,var(--_ac-bg))] data-[state=open]:bg-[var(--md-comp-accordion-expanded-container-color,var(--md-sys-color-surface))]",
  "[transition:border-radius_var(--_ac-duration)_var(--_ac-spatial),background-color_var(--_ac-effects-duration)_var(--_ac-effects)]",
  "not-last:after:pointer-events-none not-last:after:absolute not-last:after:inset-x-[var(--md-comp-accordion-inline-space,1rem)] not-last:after:bottom-0 not-last:after:border-b not-last:after:border-[color:var(--_ac-divider)]",
  "forced-colors:not-last:after:border-[color:CanvasText]",
];

export const HEADER =
  "flex min-w-0 items-center rounded-t-[inherit] rounded-b-[inherit] group-data-[state=open]/accordion-item:rounded-b-none";

export const TRIGGER = [
  "group/accordion-trigger relative isolate flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-[inherit] px-[var(--md-comp-accordion-inline-space,1rem)] py-2.5 text-start",
  "min-h-[max(3rem,var(--md-comp-accordion-trigger-height,3.5rem))] data-[supporting]:min-h-[max(3rem,var(--md-comp-accordion-two-line-height,4.5rem))]",
  "text-[color:var(--md-comp-accordion-label-color,var(--md-sys-color-on-surface))] [--_state:var(--md-comp-accordion-state-layer-color,var(--md-sys-color-on-surface))]",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[var(--_state)] before:opacity-0 before:[transition:opacity_var(--_ac-effects-duration)_var(--_ac-effects)]",
  "enabled:hover:before:opacity-[var(--md-sys-state-hover-opacity)] enabled:focus-visible:before:opacity-[var(--md-sys-state-focus-opacity)] enabled:active:before:opacity-[var(--md-sys-state-pressed-opacity)]",
  "outline-0 -outline-offset-3 outline-[color:var(--md-comp-accordion-focus-color,var(--md-sys-color-secondary))] outline-solid focus-visible:outline-3 forced-colors:outline-[color:Highlight]",
  "disabled:cursor-default disabled:opacity-38 aria-disabled:cursor-default forced-colors:disabled:text-[color:GrayText] forced-colors:disabled:opacity-100",
];

export const INDICATOR =
  "ms-auto inline-flex size-8 shrink-0 items-center justify-center rounded-full [transition:background-color_var(--_ac-effects-duration)_var(--_ac-effects)] bg-[var(--md-comp-accordion-indicator-color,var(--md-sys-color-surface))] text-[color:var(--md-comp-accordion-indicator-icon-color,var(--md-sys-color-on-surface))] group-aria-expanded/accordion-trigger:bg-[var(--md-comp-accordion-expanded-indicator-color,var(--md-sys-color-surface-container))] forced-colors:[color:ButtonText]";

export const INDICATOR_GLYPH =
  "flex size-5 items-center justify-center [transition:rotate_var(--_ac-duration)_var(--_ac-spatial)] group-aria-expanded/accordion-trigger:rotate-180 [&>svg]:size-full";

export const PANEL =
  "grid min-w-0 grid-rows-[0fr] data-[state=open]:grid-rows-[1fr] [transition:grid-template-rows_var(--_ac-duration)_var(--_ac-spatial)]";

export const PANEL_CLIP =
  "min-h-0 min-w-0 overflow-clip [visibility:var(--_ac-visibility)] [transition:visibility_0s_var(--_ac-visibility-delay)]";

export const PANEL_STATE =
  "[--_ac-visibility:hidden] [--_ac-visibility-delay:var(--_ac-duration)] data-[state=open]:[--_ac-visibility:visible] data-[state=open]:[--_ac-visibility-delay:0s]";

export const PANEL_BODY =
  "flow-root min-w-0 px-[var(--md-comp-accordion-panel-inline-space,var(--md-comp-accordion-inline-space,1rem))] pt-[var(--md-comp-accordion-panel-top-space,0.25rem)] pb-[var(--md-comp-accordion-panel-bottom-space,1rem)] text-body-medium wrap-break-word text-[color:var(--md-comp-accordion-panel-color,var(--md-sys-color-on-surface-variant))]";
