import { cva } from "class-variance-authority";

export const IMAGE_LIST_CONTAINER =
  "@container/chatool-image-list w-full min-w-0";

export const imageListVariants = cva(
  [
    "m-0 min-w-0 p-0 list-none",
    "[--_image-list-columns:var(--_image-list-columns-base)]",
    "@min-[18rem]/chatool-image-list:[--_image-list-columns:var(--_image-list-columns-compact)]",
    "@min-[32rem]/chatool-image-list:[--_image-list-columns:var(--_image-list-columns-medium)]",
    "@min-[48rem]/chatool-image-list:[--_image-list-columns:var(--_image-list-columns-expanded)]",
    "[--_image-list-gap:var(--md-comp-image-list-gap,8px)]",
    "[--_image-list-radius:var(--md-comp-image-list-shape,var(--_image-list-corner))]",
    "[--_image-list-woven-ratio:initial]",
  ],
  {
    variants: {
      variant: {
        standard: [
          "grid grid-cols-[repeat(var(--_image-list-columns),minmax(0,1fr))] items-start gap-(--_image-list-gap)",
          "[--_image-list-aspect:var(--md-comp-image-list-aspect-ratio,1/1)]",
        ],
        quilted: [
          "grid grid-cols-[repeat(var(--_image-list-columns),minmax(0,1fr))] gap-(--_image-list-gap)",
          "[--_image-list-aspect:auto] [--_image-list-media-height:100%]",
          // Square tracks keep tile proportions coherent as the container resizes.
          "auto-rows-[var(--md-comp-image-list-quilt-row-size,max(0px,calc((100cqi_-_(var(--_image-list-columns)_-_1)_*_var(--_image-list-gap))_/_var(--_image-list-columns))))]",
          // Sparse auto-placement keeps visual and DOM order aligned.
          "[&>[data-slot=image-list-item]]:col-span-[min(var(--_image-list-column-span),var(--_image-list-columns))]",
          "[&>[data-slot=image-list-item]]:row-span-[calc(1_+_(var(--_image-list-row-span)_-_1)*min(1,var(--_image-list-columns)_-_1))]",
        ],
        woven: [
          "grid grid-cols-[repeat(var(--_image-list-columns),minmax(0,1fr))] items-center gap-(--_image-list-gap)",
          "[--_image-list-aspect:var(--md-comp-image-list-aspect-ratio,1/1)]",
          "[&>[data-slot=image-list-item]:nth-child(even)]:[--_image-list-woven-ratio:var(--md-comp-image-list-woven-aspect-ratio,5/7)]",
        ],
        masonry: [
          "columns-(--_image-list-columns) gap-(--_image-list-gap)",
          "[--_image-list-aspect:var(--md-comp-image-list-aspect-ratio,auto)]",
          "[&>[data-slot=image-list-item]]:mb-(--_image-list-gap)",
          "[&>[data-slot=image-list-item]]:break-inside-avoid",
        ],
      },
      shape: {
        square: "[--_image-list-corner:var(--md-sys-shape-corner-none,0px)]",
        small: "[--_image-list-corner:var(--md-sys-shape-corner-small,8px)]",
        medium: "[--_image-list-corner:var(--md-sys-shape-corner-medium,12px)]",
        large: "[--_image-list-corner:var(--md-sys-shape-corner-large,16px)]",
        "extra-large":
          "[--_image-list-corner:var(--md-sys-shape-corner-extra-large,28px)]",
      },
    },
    defaultVariants: { variant: "standard", shape: "large" },
  },
);

export const captionPlacements = {
  below: [
    "[--_image-list-caption-row:2] [--_image-list-caption-radius:0px]",
    "[--_image-list-caption-pointer:auto]",
    "[--_image-list-caption-bg:var(--md-comp-image-list-caption-container-color,transparent)]",
    "[--_image-list-caption-fg:var(--md-comp-image-list-caption-color,var(--md-sys-color-on-surface))]",
  ],
  overlay: [
    "[--_image-list-caption-row:1] [--_image-list-caption-radius:var(--_image-list-radius)]",
    "[--_image-list-caption-pointer:none]",
    "[--_image-list-caption-bg:var(--md-comp-image-list-overlay-color,color-mix(in_srgb,var(--md-sys-color-scrim)_72%,transparent))]",
    "[--_image-list-caption-fg:var(--md-comp-image-list-on-overlay-color,white)]",
  ],
};

export const imageListItemVariants = cva(
  "min-w-0 relative isolate grid w-full grid-cols-1 grid-rows-[minmax(0,1fr)_auto] has-[:focus-visible]:z-10",
  { variants: { captionPlacement: captionPlacements } },
);

export const IMAGE_LIST_MEDIA = [
  "relative col-start-1 row-start-1 block h-[var(--_image-list-media-height,auto)] w-full min-w-0 min-h-0 overflow-hidden",
  "aspect-[var(--_image-list-item-aspect,var(--_image-list-woven-ratio,var(--_image-list-aspect,1/1)))]",
  "rounded-(--_image-list-radius) bg-[var(--md-comp-image-list-media-color,var(--md-sys-color-surface-container-highest))]",
  "[&_picture]:block [&_picture]:size-full [&_img]:block [&_img]:size-full [&_img]:[object-fit:var(--md-comp-image-list-object-fit,cover)]",
  "focus-visible:outline-solid focus-visible:outline-[length:var(--md-comp-image-list-focus-width,3px)] focus-visible:outline-[color:var(--md-comp-image-list-focus-color,var(--md-sys-color-secondary))] focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[color:Highlight]",
  "[&:is(a[href],button:enabled):not([aria-disabled=true])]:cursor-pointer",
  "after:pointer-events-none after:absolute after:inset-0 after:bg-(--md-sys-color-scrim) after:opacity-0 motion-safe:after:transition-opacity motion-safe:after:duration-(--md-sys-motion-duration-short2)",
  "[&:is(a[href],button:enabled):not([aria-disabled=true])]:hover:after:opacity-[var(--md-sys-state-hover-opacity,0.08)]",
  "[&:is(a[href],button:enabled):not([aria-disabled=true])]:active:after:opacity-[var(--md-sys-state-pressed-opacity,0.1)]",
].join(" ");

export const IMAGE_LIST_CAPTION = [
  "[pointer-events:var(--_image-list-caption-pointer,auto)] isolate col-start-1 row-start-[var(--_image-list-caption-row,2)] flex min-h-10 min-w-0 items-center gap-2 self-end px-3 py-2",
  "rounded-b-(--_image-list-caption-radius) bg-[var(--_image-list-caption-bg)]",
  "text-body-large text-[color:var(--_image-list-caption-fg,var(--md-sys-color-on-surface))]",
  "forced-colors:bg-[Canvas] forced-colors:text-[color:CanvasText]",
].join(" ");
