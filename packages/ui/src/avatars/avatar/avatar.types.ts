import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { avatarVariants } from "./avatar.variants";

type AvatarVariants = VariantProps<typeof avatarVariants>;

export type AvatarSize = NonNullable<AvatarVariants["size"]>;
export type AvatarShape = NonNullable<AvatarVariants["shape"]>;
export type AvatarColor = NonNullable<AvatarVariants["color"]>;
export type AvatarPresenceState = "online" | "away" | "busy" | "offline";

export interface AvatarPresence {
  /** State represented by both a distinct symbol and a Material color pair. */
  state: AvatarPresenceState;
  /** Localized description, such as "In a meeting". Defaults to the English state name. */
  label?: string;
}

export type AvatarImageProps = Omit<
  React.ComponentPropsWithoutRef<"img">,
  "src" | "alt" | "children" | "dangerouslySetInnerHTML"
>;

export interface AvatarProps
  extends Omit<React.ComponentProps<"span">, "color">, AvatarVariants {
  /** Full identity used for the accessible name and automatic initials. */
  name?: string;
  /** Profile image URL. Missing or failed images use the fallback. */
  src?: string;
  /** Native image options, including srcSet, sizes, loading and object positioning. */
  imgProps?: AvatarImageProps;
  /** Override the derived initials. An empty string uses the generic icon. */
  initials?: string;
  /** Custom visual fallback, such as a team icon, ahead of initials or the generic icon. */
  fallback?: React.ReactNode;
  /** Custom fallback content, or the single host element when `asChild` is set. */
  children?: React.ReactNode;
  /** Optional presence indicator and accessible description. */
  presence?: AvatarPresence;
  /** Hide redundant identity and presence when equivalent text is already visible. */
  decorative?: boolean;
  /** Render onto a single native link, button, or compatible adapter supplied as children. */
  asChild?: boolean;
}
