import type { ComponentPropsWithRef, ReactNode } from "react";

export type AdaptivePane = "primary" | "secondary" | "tertiary";

export type AdaptiveLayoutPattern = "list-detail" | "supporting-pane" | "split";

export type AdaptiveLayoutClassNames = Partial<
  Record<"grid" | AdaptivePane, string>
>;

export interface AdaptiveLayoutProps extends Omit<
  ComponentPropsWithRef<"div">,
  "children"
> {
  /** Main content, or the list in a list–detail layout. */
  children: ReactNode;
  /** Detail view or supporting content. */
  secondary?: ReactNode;
  /** Optional contextual content. A third column opens at 1600px. */
  tertiary?: ReactNode;
  /** Controls the relative widths of the side-by-side panes. */
  pattern?: AdaptiveLayoutPattern;
  /** Pane visible when only one fits. Keep this in application or route state. */
  activePane?: AdaptivePane;
  /** Stack content vertically when it cannot fit side by side. */
  overflow?: "switch" | "stack";
  /** Container width at which the second column opens. */
  twoPaneAt?: "medium" | "expanded" | "large";
  /** Use Material's logical horizontal margins, or align flush to the parent. */
  inset?: "material" | "none";
  /** Apply Material surface roles and extra-large corners to pane wrappers. */
  appearance?: "plain" | "tonal";
  /** Animate a pane entering view on browsers with @starting-style support. */
  animate?: boolean;
  classNames?: AdaptiveLayoutClassNames;
}

export interface AdaptiveFeedProps extends ComponentPropsWithRef<"div"> {
  /** Minimum desired card width. Below this width the card fills its track. */
  minItemSize?: string;
  /** Upper limit for the number of columns in the feed. */
  maxColumns?: number;
}
