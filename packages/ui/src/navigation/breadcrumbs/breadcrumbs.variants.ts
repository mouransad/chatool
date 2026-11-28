import { cva } from "class-variance-authority";

export const breadcrumbsVariants = cva(
  "min-w-0 @container/chatool-breadcrumbs",
  {
    variants: {
      variant: {
        standard:
          "[--breadcrumbs-current-color:transparent] [--breadcrumbs-current-text-color:var(--md-sys-color-on-surface)]",
        tonal:
          "[--breadcrumbs-current-color:var(--md-sys-color-secondary-container)] [--breadcrumbs-current-text-color:var(--md-sys-color-on-secondary-container)]",
      },
      size: {
        s: "text-label-large [--breadcrumbs-icon-size:1rem] [--breadcrumbs-pill-height:2rem] [--breadcrumbs-pill-padding:0.625rem]",
        m: "text-title-small [--breadcrumbs-icon-size:1.25rem] [--breadcrumbs-pill-height:2.5rem] [--breadcrumbs-pill-padding:0.75rem]",
      },
    },
    defaultVariants: { variant: "tonal", size: "s" },
  },
);

// Keep the complete trail until the menu is interactive. Moving focus into a
// candidate or the menu pins its layout while a container changes size.
export const BREADCRUMBS_LIST = [
  "group/breadcrumb-list flex flex-wrap items-center gap-x-[var(--md-comp-breadcrumbs-gap,0.125rem)]",
  "data-[collapse=always]:[--breadcrumbs-candidate-display:none] data-[collapse=always]:[--breadcrumbs-overflow-display:flex]",
  "@max-[34rem]/chatool-breadcrumbs:data-[collapse=responsive]:[--breadcrumbs-candidate-display:none] @max-[34rem]/chatool-breadcrumbs:data-[collapse=responsive]:[--breadcrumbs-overflow-display:flex]",
  "has-[[data-breadcrumb-overflow]:focus-within]:[--breadcrumbs-candidate-display:none] has-[[data-breadcrumb-overflow]:focus-within]:[--breadcrumbs-overflow-display:flex]",
  "has-[[data-breadcrumb-overflow]_[data-state=open]]:[--breadcrumbs-candidate-display:none] has-[[data-breadcrumb-overflow]_[data-state=open]]:[--breadcrumbs-overflow-display:flex]",
].join(" ");

export const BREADCRUMBS_CANDIDATE =
  "group-[:has([data-breadcrumb-ready]):not(:has([data-breadcrumb-candidate]:focus-within))]/breadcrumb-list:[display:var(--breadcrumbs-candidate-display,flex)]";

export const BREADCRUMBS_OVERFLOW =
  "hidden group-[:has([data-breadcrumb-ready]):not(:has([data-breadcrumb-candidate]:focus-within))]/breadcrumb-list:[display:var(--breadcrumbs-overflow-display,none)]";

export const BREADCRUMBS_ITEM = "flex min-w-0 max-w-full items-center";

export const BREADCRUMBS_SEPARATOR =
  "pointer-events-none grid size-4 shrink-0 place-items-center text-[color:var(--md-comp-breadcrumbs-separator-color,var(--md-sys-color-on-surface-variant))]";

export const BREADCRUMBS_ICON =
  "pointer-events-none grid size-(--breadcrumbs-icon-size) shrink-0 place-items-center [&_svg]:size-full";

export const BREADCRUMBS_CONTROL =
  "group/breadcrumb-control relative inline-flex min-h-[max(3rem,var(--md-comp-breadcrumbs-target-size,3rem))] min-w-[max(3rem,var(--md-comp-breadcrumbs-target-size,3rem))] max-w-full cursor-pointer items-center justify-center text-[color:var(--md-comp-breadcrumbs-link-color,var(--md-sys-color-primary))] no-underline outline-none focus-visible:z-10 forced-colors:text-[color:LinkText]";

export const BREADCRUMBS_PILL = [
  "relative isolate inline-flex min-h-[var(--md-comp-breadcrumbs-pill-height,var(--breadcrumbs-pill-height))] min-w-0 items-center gap-2 rounded-[var(--md-comp-breadcrumbs-shape,var(--md-sys-shape-corner-full))] px-[var(--breadcrumbs-pill-padding)] py-1",
  "group-focus-visible/breadcrumb-control:outline-3 group-focus-visible/breadcrumb-control:outline-solid group-focus-visible/breadcrumb-control:outline-offset-2 group-focus-visible/breadcrumb-control:outline-[color:var(--md-comp-breadcrumbs-focus-color,var(--md-sys-color-secondary))] forced-colors:group-focus-visible/breadcrumb-control:outline-[color:Highlight]",
].join(" ");

export const BREADCRUMBS_STATE_LAYER = [
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current before:opacity-0 before:[transition:opacity_var(--md-sys-motion-duration-short3)_var(--md-sys-motion-easing-standard)]",
  "group-hover/breadcrumb-control:before:opacity-(--md-sys-state-hover-opacity) group-focus-visible/breadcrumb-control:before:opacity-(--md-sys-state-focus-opacity) group-active/breadcrumb-control:before:opacity-(--md-sys-state-pressed-opacity) group-data-[state=open]/breadcrumb-control:before:opacity-(--md-sys-state-pressed-opacity)",
  "motion-reduce:before:transition-none forced-colors:before:hidden",
].join(" ");

export const BREADCRUMBS_CURRENT =
  "bg-[var(--md-comp-breadcrumbs-current-color,var(--breadcrumbs-current-color))] font-semibold text-[color:var(--md-comp-breadcrumbs-current-text-color,var(--breadcrumbs-current-text-color))] forced-colors:text-[color:CanvasText]";
