import type { CSSProperties } from "react";
import { cn } from "@chatool/utils";

import type { ImageListProps } from "./image-list.types";
import {
  captionPlacements,
  IMAGE_LIST_CONTAINER,
  imageListVariants,
} from "./image-list.variants";

const columnCount = (value: number | undefined, fallback: number) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.max(1, Math.min(12, Math.floor(value)))
    : fallback;

const ImageList = ({
  variant: variantProp,
  shape,
  columns,
  gap,
  aspectRatio,
  captionPlacement,
  containerClassName,
  className,
  style,
  ...props
}: ImageListProps) => {
  const variant = variantProp ?? "standard";
  const placement =
    captionPlacement ?? (variant === "quilted" ? "overlay" : "below");
  const fixed = typeof columns === "number" ? columns : undefined;
  const responsive = typeof columns === "object" ? columns : undefined;

  return (
    <div
      data-slot="image-list-container"
      className={cn(IMAGE_LIST_CONTAINER, containerClassName)}
    >
      <ul
        role="list"
        {...props}
        data-slot="image-list"
        data-variant={variant}
        className={cn(
          imageListVariants({ variant, shape: shape ?? "large" }),
          captionPlacements[placement],
          variant !== "quilted" && "[--_image-list-media-height:initial]",
          className,
        )}
        style={
          {
            "--_image-list-columns-base": columnCount(
              fixed ?? responsive?.base,
              1,
            ),
            "--_image-list-columns-compact": columnCount(
              fixed ?? responsive?.compact,
              2,
            ),
            "--_image-list-columns-medium": columnCount(
              fixed ?? responsive?.medium,
              3,
            ),
            "--_image-list-columns-expanded": columnCount(
              fixed ?? responsive?.expanded,
              4,
            ),
            "--md-comp-image-list-gap":
              typeof gap === "number"
                ? Number.isFinite(gap)
                  ? `${Math.max(0, gap)}px`
                  : undefined
                : gap,
            "--md-comp-image-list-aspect-ratio": aspectRatio,
            ...style,
          } as CSSProperties
        }
      />
    </div>
  );
};

export default ImageList;
