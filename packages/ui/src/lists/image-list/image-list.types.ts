import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { imageListVariants } from "./image-list.variants";

export type ImageListCaptionPlacement = "below" | "overlay";

/** Column counts measured against the gallery's available width. */
export interface ImageListColumns {
  /** Below 18rem. Defaults to 1. */
  base?: number;
  /** From 18rem. Defaults to 2. */
  compact?: number;
  /** From 32rem. Defaults to 3. */
  medium?: number;
  /** From 48rem. Defaults to 4. */
  expanded?: number;
}

export interface ImageListProps
  extends React.ComponentProps<"ul">, VariantProps<typeof imageListVariants> {
  /** A fixed column count or overrides for the container breakpoints. */
  columns?: number | ImageListColumns;
  /** Gap between tiles, as a CSS length or a number in pixels. */
  gap?: string | number;
  /** Default ratio for standard, the square slot in woven, or framed masonry. */
  aspectRatio?: React.CSSProperties["aspectRatio"];
  /** Caption position. Quilted defaults to overlay, the other layouts to below. */
  captionPlacement?: ImageListCaptionPlacement;
  /** Size or position the outer container that owns the responsive breakpoints. */
  containerClassName?: string;
}

export interface ImageListItemProps extends React.ComponentProps<"li"> {
  /** Media such as an img, picture, or framework image. */
  children: React.ReactNode;
  /** Visible label associated with the image through its list item. */
  caption?: React.ReactNode;
  /** Adjacent controls, separate from the primary image link or button. */
  actions?: React.ReactNode;
  /** Override the list's caption position for this item. */
  captionPlacement?: ImageListCaptionPlacement;
  /** Number of tracks to span in the quilted layout, capped at the current count. */
  columnSpan?: number;
  /** Number of tracks to span in the quilted layout. Collapses to 1 in one column. */
  rowSpan?: number;
  /** Override the media ratio in standard, woven, or masonry. */
  aspectRatio?: React.CSSProperties["aspectRatio"];
  /** Put the media frame on a single child, typically an anchor or button. */
  mediaAsChild?: boolean;
  /** Additional classes for the media frame or its slotted child. */
  mediaClassName?: string;
  /** Additional classes for the caption and actions container. */
  captionClassName?: string;
}
