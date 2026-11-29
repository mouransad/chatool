import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { avatarGroupVariants } from "./avatar-group.variants";

export interface AvatarGroupOverflowRenderProps {
  /** Exact number of identities beyond the visible avatar slots. */
  count: number;
  /** Accessible label to use on the rendered control. */
  label: string;
  /** Styled, aria-hidden count to render inside the control. */
  visual: React.ReactElement;
  /** Styles for a native control with the Material touch target and focus ring. */
  triggerClassName: string;
}

export interface AvatarGroupProps
  extends React.ComponentProps<"ul">, VariantProps<typeof avatarGroupVariants> {
  /** Maximum visible avatars. The overflow counter takes an additional slot. */
  maxVisible?: number;
  /** Known total when only a subset of the avatars is supplied. */
  total?: number;
  /** BCP 47 locale for formatting the visible and spoken numbers. */
  locale?: string;
  /** Localized spoken count, or a formatter receiving the exact count and localized digits. */
  overflowLabel?: string | ((count: number, formattedCount: string) => string);
  /** Destination for the overflow count, for example the full member directory. */
  overflowHref?: string;
  /** Compose a disclosure or custom link. Takes precedence over overflowHref. */
  renderOverflow?: (props: AvatarGroupOverflowRenderProps) => React.ReactNode;
  /** Class name applied to each avatar's list item. */
  itemClassName?: string;
  /** Class name applied to the overflow list item. */
  overflowClassName?: string;
}
