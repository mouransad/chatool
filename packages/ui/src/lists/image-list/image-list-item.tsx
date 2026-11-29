import type { CSSProperties } from "react";
import { cn } from "@chatool/utils";
import { Slot } from "radix-ui";

import type { ImageListItemProps } from "./image-list.types";
import {
  IMAGE_LIST_CAPTION,
  IMAGE_LIST_MEDIA,
  imageListItemVariants,
} from "./image-list.variants";

const span = (value: number) =>
  Number.isFinite(value) ? Math.max(1, Math.min(12, Math.floor(value))) : 1;

const ImageListItem = ({
  children,
  caption,
  actions,
  captionPlacement,
  columnSpan = 1,
  rowSpan = 1,
  aspectRatio,
  mediaAsChild,
  mediaClassName,
  captionClassName,
  className,
  style,
  ...props
}: ImageListItemProps) => {
  const Media = mediaAsChild ? Slot.Root : "div";
  const hasCaption = caption != null && typeof caption !== "boolean";
  const hasActions = actions != null && typeof actions !== "boolean";

  return (
    <li
      {...props}
      data-slot="image-list-item"
      className={cn(imageListItemVariants({ captionPlacement }), className)}
      style={
        {
          "--_image-list-column-span": span(columnSpan),
          "--_image-list-row-span": span(rowSpan),
          "--_image-list-item-aspect": aspectRatio ?? "initial",
          ...style,
        } as CSSProperties
      }
    >
      <Media
        data-slot="image-list-media"
        className={cn(IMAGE_LIST_MEDIA, mediaClassName)}
      >
        {children}
      </Media>
      {(hasCaption || hasActions) && (
        <div
          data-slot="image-list-caption"
          className={cn(IMAGE_LIST_CAPTION, captionClassName)}
        >
          {hasCaption && (
            <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
              {caption}
            </div>
          )}
          {hasActions && (
            <div
              data-slot="image-list-actions"
              className="gap-1 pointer-events-auto ms-auto flex shrink-0 items-center"
            >
              {actions}
            </div>
          )}
        </div>
      )}
    </li>
  );
};

export default ImageListItem;
