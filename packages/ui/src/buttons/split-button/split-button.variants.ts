import { cva } from "class-variance-authority";

import { BASE } from "../config";

/**
 * Material 3 SplitButton size tokens. Each row defines the visual height,
 * interactive inner radius, leading padding, and trailing width/icon/offset.
 * The trailing width is the glyph box plus its two padding tokens.
 */
export const splitButtonVariants = cva(
  [
    "inline-flex max-w-full gap-[var(--md-comp-split-button-gap,0.125rem)] align-middle",
    "[--split-height:var(--md-comp-split-button-height,var(--split-size))]",
    "[--split-hit-inset:max(0px,calc((3rem_-_var(--split-height))_/_2))]",
    "[--split-outer:calc(var(--split-height)_/_2)]",
    "[--split-morph:var(--md-comp-split-button-shape-duration,212ms)_var(--md-comp-split-button-shape-easing,linear(0,0.081,0.242,0.412,0.561,0.681,0.772,0.84,0.889,0.924,0.948,0.965,0.976,0.984,0.989,0.993,0.995,0.997,1))]",
    // Standard fast spatial spring (damping ratio 0.9, stiffness 1400).
    "[--split-rotation:var(--md-comp-split-button-chevron-duration,169ms)_var(--md-comp-split-button-chevron-easing,linear(0,0.055,0.178,0.323,0.464,0.59,0.695,0.78,0.845,0.894,0.929,0.955,0.972,0.984,0.991,0.996,0.999,1))]",
  ],
  {
    variants: {
      variant: {
        filled:
          "[--split-fg:var(--md-sys-color-on-primary)] [--split-fill:var(--md-sys-color-primary)] [--split-hover-elevation:var(--md-sys-elevation-1)]",
        tonal:
          "[--split-fg:var(--md-sys-color-on-secondary-container)] [--split-fill:var(--md-sys-color-secondary-container)] [--split-hover-elevation:var(--md-sys-elevation-1)]",
        elevated:
          "[--split-elevation:var(--md-sys-elevation-1)] [--split-fg:var(--md-sys-color-primary)] [--split-fill:var(--md-sys-color-surface-container-low)] [--split-hover-elevation:var(--md-sys-elevation-2)]",
        outlined:
          "[--split-border:var(--split-outline-width,1px)] [--split-disabled-fill:transparent] [--split-fg:var(--md-sys-color-on-surface-variant)] [--split-fill:transparent]",
      },
      size: {
        xs: "text-label-large [--split-action-icon:1.25rem] [--split-chevron-size:1.375rem] [--split-inner:0.25rem] [--split-interacting:0.5rem] [--split-label-gap:0.25rem] [--split-optical-offset:0.0625rem] [--split-pad-end:0.625rem] [--split-pad-start:0.75rem] [--split-size:2rem] [--split-trailing-width:3rem]",
        s: "text-label-large [--split-action-icon:1.25rem] [--split-chevron-size:1.375rem] [--split-inner:0.25rem] [--split-interacting:0.75rem] [--split-label-gap:0.5rem] [--split-optical-offset:0.0625rem] [--split-pad-end:0.75rem] [--split-pad-start:1rem] [--split-size:2.5rem] [--split-trailing-width:3rem]",
        m: "text-title-medium [--split-action-icon:1.5rem] [--split-chevron-size:1.625rem] [--split-inner:0.25rem] [--split-interacting:0.75rem] [--split-label-gap:0.5rem] [--split-optical-offset:0.125rem] [--split-pad-end:1.5rem] [--split-pad-start:1.5rem] [--split-size:3.5rem] [--split-trailing-width:3.5rem]",
        l: "text-headline-small [--split-action-icon:2rem] [--split-chevron-size:2.375rem] [--split-inner:0.5rem] [--split-interacting:1.25rem] [--split-label-gap:0.75rem] [--split-optical-offset:0.1875rem] [--split-outline-width:2px] [--split-pad-end:3rem] [--split-pad-start:3rem] [--split-size:6rem] [--split-trailing-width:6rem]",
        xl: "leading-10 font-normal tracking-normal text-[2rem] [--split-action-icon:2.5rem] [--split-chevron-size:3.125rem] [--split-inner:0.75rem] [--split-interacting:1.25rem] [--split-label-gap:1rem] [--split-optical-offset:0.375rem] [--split-outline-width:3px] [--split-pad-end:4rem] [--split-pad-start:4rem] [--split-size:8.5rem] [--split-trailing-width:8.5rem]",
      },
    },
    defaultVariants: { variant: "filled", size: "s" },
  },
);

const segment = [
  BASE,
  "group/split rounded-none [font:inherit] min-h-[max(3rem,var(--split-height))] min-w-12 py-[var(--split-hit-inset)]",
  "text-[color:var(--split-content,var(--md-comp-split-button-label-text-color,var(--split-fg)))] [--_state:var(--md-comp-split-button-state-layer-color,currentColor)]",
  "[--split-corner:var(--split-open-corner,var(--split-interaction-corner,var(--md-comp-split-button-inner-corner,var(--split-inner))))]",
  "enabled:hover:[--split-interaction-corner:var(--split-interacting)] enabled:active:[--split-interaction-corner:var(--split-interacting)] focus-visible:[--split-interaction-corner:var(--split-interacting)]",
  "enabled:hover:[--split-hover-alpha:var(--md-sys-state-hover-opacity,0.08)] focus-visible:[--split-focus-alpha:var(--md-sys-state-focus-opacity,0.1)] enabled:active:[--split-press-alpha:var(--md-sys-state-pressed-opacity,0.1)]",
  "[--split-alpha:var(--split-press-alpha,var(--split-open-alpha,var(--split-focus-alpha,var(--split-hover-alpha,0))))]",
  "focus-visible:z-10 disabled:cursor-default disabled:[--split-elevation:none]",
  "[&:disabled:not([data-loading])]:[--split-content:color-mix(in_srgb,var(--md-sys-color-on-surface)_38%,transparent)]",
  "forced-colors:text-[color:ButtonText] forced-colors:disabled:text-[color:GrayText]",
].join(" ");

export const actionSegment = `${segment} flex-auto whitespace-normal [overflow-wrap:anywhere] ps-[var(--split-pad-start)] pe-[var(--split-pad-end)] [--split-start-radius:var(--split-outer)] [--split-end-radius:var(--split-corner)]`;

export const menuSegment = [
  segment,
  "w-[var(--md-comp-split-button-trailing-width,var(--split-trailing-width))] shrink-0",
  "[--split-start-radius:var(--split-corner)] [--split-end-radius:var(--split-outer)]",
  "aria-expanded:[--split-open-corner:var(--split-outer)] aria-expanded:[--split-open-alpha:var(--md-sys-state-pressed-opacity,0.1)]",
  "[--split-shift:calc(-1_*_var(--split-optical-offset))] [&:dir(rtl)]:[--split-shift:var(--split-optical-offset)]",
  "[--split-turn:180deg] [&:dir(rtl)]:[--split-turn:-180deg]",
].join(" ");

/** The paint box sits inside the real 48px hit target on XS and S. */
export const plate = [
  "pointer-events-none absolute inset-x-0 inset-y-[var(--split-hit-inset)] -z-10 isolate",
  "[border-start-start-radius:var(--split-start-radius)] [border-end-start-radius:var(--split-start-radius)] [border-start-end-radius:var(--split-end-radius)] [border-end-end-radius:var(--split-end-radius)]",
  "bg-[var(--split-container,var(--md-comp-split-button-container-color,var(--split-fill)))]",
  "border-solid border-[length:var(--split-border,0px)] border-[color:var(--split-stroke,var(--md-comp-split-button-outline-color,var(--md-sys-color-outline-variant)))]",
  "[box-shadow:var(--split-elevation,none)] group-hover/split:[box-shadow:var(--split-current-shadow,var(--split-hover-elevation,none))] group-disabled/split:[--split-current-shadow:none]",
  "group-[&:disabled:not([data-loading])]/split:[--split-container:var(--split-disabled-fill,color-mix(in_srgb,var(--md-sys-color-on-surface)_12%,transparent))]",
  "group-[&:disabled:not([data-loading])]/split:[--split-stroke:color-mix(in_srgb,var(--md-sys-color-on-surface)_12%,transparent)]",
  "before:absolute before:inset-0 before:rounded-[inherit] before:bg-[var(--_state)] before:opacity-[var(--split-alpha)] before:transition-opacity before:content-['']",
  "outline-0 outline-offset-2 outline-solid outline-[color:var(--md-comp-split-button-focus-color,var(--md-sys-color-secondary))] group-focus-visible/split:outline-3",
  "[transition:border-radius_var(--split-morph),box-shadow_var(--md-sys-motion-duration-short4)_var(--md-sys-motion-easing-standard)] motion-reduce:transition-none",
  "forced-colors:border forced-colors:border-[color:ButtonText] forced-colors:outline-[color:Highlight] forced-colors:group-disabled/split:border-[color:GrayText]",
].join(" ");

export const chevron =
  "size-[var(--split-chevron-size)] translate-x-[var(--split-shift)] group-aria-expanded/split:translate-x-0 group-aria-expanded/split:rotate-[var(--split-turn)] [transition:rotate_var(--split-rotation),translate_var(--split-morph)] motion-reduce:transition-none";
