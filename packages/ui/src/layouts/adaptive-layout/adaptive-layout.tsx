import { cn } from "@chatool/utils";

import type { AdaptiveLayoutProps } from "./adaptive-layout.types";
import {
  adaptiveGridVariants,
  ADAPTIVE_LAYOUT,
  adaptivePatternVariants,
  adaptivePaneVariants,
  pairClasses,
  paneOrder,
  tripleClasses,
} from "./adaptive-layout.variants";

const AdaptiveLayout = ({
  children,
  secondary,
  tertiary,
  pattern,
  activePane = "primary",
  overflow = "switch",
  twoPaneAt = "expanded",
  inset,
  appearance = "plain",
  animate,
  className,
  classNames,
  ...props
}: AdaptiveLayoutProps) => {
  const panes = { primary: children, secondary, tertiary };
  const present = paneOrder.filter(
    (pane) => panes[pane] != null && typeof panes[pane] !== "boolean",
  );
  const active = present.includes(activePane) ? activePane : present[0];
  const stack = overflow === "stack";
  const pair = pairClasses[twoPaneAt];
  const hasPair = present.length >= 2;
  const hasTriple = present.length === 3;
  // A requested extra pane takes the place of the second pane until all three fit.
  const visiblePair =
    active === "tertiary" && !stack
      ? [present[0], active]
      : present.slice(0, 2);

  return (
    <div
      {...props}
      data-slot="adaptive-layout"
      className={cn(ADAPTIVE_LAYOUT, className)}
    >
      <div
        data-slot="adaptive-layout-grid"
        className={cn(
          adaptiveGridVariants({ inset }),
          adaptivePatternVariants({ pattern }),
          hasPair && pair.grid,
          hasTriple && tripleClasses.grid,
          classNames?.grid,
        )}
      >
        {present.map((pane) => {
          const inPair = visiblePair.includes(pane);

          return (
            <div
              key={pane}
              data-adaptive-pane={pane}
              className={cn(
                adaptivePaneVariants({
                  surface: appearance === "tonal" ? pane : "plain",
                  animate,
                }),
                !stack && pane !== active && "hidden",
                hasPair && (inPair ? pair.show : stack ? pair.span : pair.hide),
                hasTriple && tripleClasses.show,
                classNames?.[pane],
              )}
            >
              {panes[pane]}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdaptiveLayout;
