import { cva } from "class-variance-authority";

export const dataTableVariants = cva(
  "min-w-0 overflow-hidden rounded-[var(--md-comp-data-table-container-shape,var(--md-sys-shape-corner-extra-large))] border bg-[var(--md-comp-data-table-container-color,var(--dt-surface))] text-[color:var(--md-comp-data-table-text-color,var(--md-sys-color-on-surface))] forced-colors:border-[CanvasText]",
  {
    variants: {
      appearance: {
        filled:
          "border-transparent [--dt-header:var(--md-sys-color-surface-container)] [--dt-surface:var(--md-sys-color-surface-container-low)]",
        outlined:
          "border-outline-variant [--dt-header:var(--md-sys-color-surface-container-low)] [--dt-surface:var(--md-sys-color-surface)]",
      },
      density: {
        compact: "[--dt-padding:8px] [--dt-row:48px]",
        standard: "[--dt-padding:10px] [--dt-row:52px]",
        comfortable: "[--dt-padding:16px] [--dt-row:64px]",
      },
    },
    defaultVariants: { appearance: "filled", density: "standard" },
  },
);

export const CELL_PADDING =
  "px-[var(--md-comp-data-table-cell-inline-padding,16px)]";
export const DIVIDER =
  "border-[color:var(--md-comp-data-table-divider-color,var(--md-sys-color-outline-variant))] forced-colors:border-[GrayText]";
export const FOCUS =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--md-comp-data-table-focus-color,var(--md-sys-color-secondary))] forced-colors:focus-visible:outline-[Highlight]";
export const MOTION =
  "motion-safe:transition-colors motion-safe:duration-[var(--md-sys-motion-duration-short3)] motion-safe:ease-[var(--md-sys-motion-easing-standard)]";
export const HEADER_HEIGHT = "h-[var(--md-comp-data-table-header-height,56px)]";
export const ALIGN = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};
export const JUSTIFY = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};
export const HEADER_CELL =
  "border-b bg-[var(--md-comp-data-table-header-color,var(--dt-header))] text-label-large text-[color:var(--md-comp-data-table-header-text-color,var(--md-sys-color-on-surface-variant))] align-middle forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]";
export const ROW =
  "h-[var(--md-comp-data-table-row-min-height,var(--dt-row))] text-body-medium data-selected:bg-[var(--md-comp-data-table-selected-row-color,var(--md-sys-color-secondary-container))] data-selected:text-[color:var(--md-comp-data-table-selected-row-text-color,var(--md-sys-color-on-secondary-container))]";
export const SORT_BUTTON =
  "flex min-h-[calc(var(--md-comp-data-table-header-height,56px)_-_1px)] w-full cursor-pointer items-center gap-2 py-2 text-inherit hover:bg-[color-mix(in_srgb,currentColor_calc(var(--md-sys-state-hover-opacity)*100%),transparent)] active:bg-[color-mix(in_srgb,currentColor_calc(var(--md-sys-state-pressed-opacity)*100%),transparent)] aria-disabled:cursor-default aria-disabled:bg-transparent";
