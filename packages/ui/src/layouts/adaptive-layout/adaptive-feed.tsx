import type { CSSProperties } from "react";
import { cn } from "@chatool/utils";

import type { AdaptiveFeedProps } from "./adaptive-layout.types";

const AdaptiveFeed = ({
  minItemSize = "240px",
  maxColumns = 4,
  className,
  style,
  ...props
}: AdaptiveFeedProps) => {
  const columns = Number.isFinite(maxColumns)
    ? Math.max(1, Math.floor(maxColumns))
    : 4;

  return (
    <div
      {...props}
      data-slot="adaptive-feed"
      className={cn(
        "min-w-0 grid grid-cols-(--_feed-tracks) gap-(--md-comp-adaptive-feed-gap)",
        "[&>*]:min-w-0 [--md-comp-adaptive-feed-gap:16px]",
        className,
      )}
      style={
        {
          "--_feed-tracks":
            "repeat(auto-fit, minmax(min(100%, max(var(--_feed-item-size), calc((100% - (var(--_feed-columns) - 1) * var(--md-comp-adaptive-feed-gap)) / var(--_feed-columns)))), 1fr))",
          "--_feed-item-size": minItemSize,
          "--_feed-columns": columns,
          ...style,
        } as CSSProperties
      }
    />
  );
};

export default AdaptiveFeed;
