import { cva } from "class-variance-authority";

export const appBarVariants = cva(
  "group/app-bar min-w-0 pointer-events-none isolate pb-[var(--_app-bar-collapse,0px)] [--_app-bar-search-surface:var(--md-comp-app-bar-search-container-color,var(--md-sys-color-surface-container-high))] [--_app-bar-surface:var(--md-comp-app-bar-container-color,var(--md-sys-color-surface))] [&[data-scrolled=true],&[data-app-bar-overlap]:not([data-scrolled=false])]:[--_app-bar-search-surface:var(--md-comp-app-bar-scrolled-search-container-color,var(--md-sys-color-surface-container-highest))] [&[data-scrolled=true],&[data-app-bar-overlap]:not([data-scrolled=false])]:[--_app-bar-surface:var(--md-comp-app-bar-scrolled-container-color,var(--md-sys-color-surface-container))]",
  {
    variants: {
      variant: {
        small: "",
        "medium-flexible":
          "[--_app-bar-title-row:3rem] data-[subtitle]:[--_app-bar-title-row:4.5rem]",
        "large-flexible":
          "[--_app-bar-title-row:3.5rem] data-[subtitle]:[--_app-bar-title-bottom:1rem] data-[subtitle]:[--_app-bar-title-row:5.5rem]",
        search: "",
      },
      scrollBehavior: {
        none: "",
        pinned:
          "inset-bs-[var(--md-comp-app-bar-sticky-offset,0px)] sticky z-20",
        "enter-always":
          "inset-bs-[var(--md-comp-app-bar-sticky-offset,0px)] sticky z-20",
        "exit-until-collapsed":
          "inset-bs-[var(--md-comp-app-bar-sticky-offset,0px)] sticky z-20",
      },
      safeArea: {
        true: "[--_app-bar-safe-left:env(safe-area-inset-left)] [--_app-bar-safe-right:env(safe-area-inset-right)] [--_app-bar-safe-top:env(safe-area-inset-top)]",
        false: "",
      },
    },
    defaultVariants: {
      variant: "small",
      scrollBehavior: "none",
      safeArea: false,
    },
  },
);

export const appBarRow = cva(
  "min-w-0 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center",
  {
    variants: {
      layout: {
        title:
          "py-1 min-h-[var(--md-comp-app-bar-row-height,4rem)] px-[var(--md-comp-app-bar-edge-padding,0.25rem)]",
        centered:
          "py-1 min-h-[var(--md-comp-app-bar-row-height,4rem)] grid-cols-[minmax(min-content,1fr)_minmax(0,max-content)_minmax(min-content,1fr)] px-[var(--md-comp-app-bar-edge-padding,0.25rem)]",
        search:
          "gap-x-2 py-1 has-[[data-slot=app-bar-navigation]:empty]:ps-0 has-[[data-slot=app-bar-actions]:empty]:pe-0 min-h-[var(--md-comp-app-bar-row-height,4rem)] px-[var(--md-comp-app-bar-edge-padding,0.25rem)]",
      },
    },
  },
);

export const appBarHeadline = cva(
  "min-w-0 text-[color:var(--md-comp-app-bar-headline-color,var(--md-sys-color-on-surface))]",
  {
    variants: {
      scale: {
        small:
          "font-[family-name:var(--md-sys-typescale-title-large-font)] text-title-large",
        medium:
          "font-[family-name:var(--md-sys-typescale-headline-medium-font)] text-headline-medium",
        large:
          "font-[family-name:var(--md-sys-typescale-display-small-font)] text-display-small",
      },
      wrap: { true: "wrap-anywhere", false: "truncate" },
    },
  },
);

export const appBarSubtitle = cva(
  "min-w-0 text-[color:var(--md-comp-app-bar-subtitle-color,var(--md-sys-color-on-surface-variant))]",
  {
    variants: {
      scale: {
        small:
          "font-[family-name:var(--md-sys-typescale-label-medium-font)] text-label-medium",
        medium:
          "font-[family-name:var(--md-sys-typescale-label-large-font)] text-label-large",
        large:
          "font-[family-name:var(--md-sys-typescale-title-medium-font)] text-title-medium",
      },
      wrap: { true: "wrap-anywhere", false: "truncate" },
    },
  },
);
