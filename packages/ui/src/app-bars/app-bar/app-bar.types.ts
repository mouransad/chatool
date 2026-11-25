import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { IconButtonProps } from "../../buttons/icon-button";
import type { appBarVariants } from "./app-bar.variants";

type AppBarVariants = VariantProps<typeof appBarVariants>;

export type AppBarScrollBehavior = NonNullable<
  AppBarVariants["scrollBehavior"]
>;

export interface AppBarClassNames {
  frame?: string;
  row?: string;
  navigation?: string;
  actions?: string;
  headline?: string;
  subtitle?: string;
  expanded?: string;
  search?: string;
  supporting?: string;
}

interface AppBarBaseProps
  extends
    React.ComponentProps<"header">,
    Omit<AppBarVariants, "variant" | "scrollBehavior"> {
  /** Compose the native header onto a single, empty host element. */
  asChild?: boolean;
  /** Leading page navigation, typically a back or menu button. */
  navigation?: React.ReactNode;
  /** Trailing actions, such as an icon button, avatar, or menu trigger. */
  actions?: React.ReactNode;
  /** A row of related controls, such as filters, below the primary content. */
  supportingContent?: React.ReactNode;
  /** Align the headline and subtitle to the start or center. */
  align?: "start" | "center";
  /** Sticky and collapsing behavior. Defaults to a normal-flow header. */
  scrollBehavior?: AppBarScrollBehavior;
  /** ID of the enclosing scrollable element. Defaults to the document scroll. */
  scrollContainer?: string;
  /** Override the tonal scroll state, independently of the scroll behavior. */
  scrolled?: boolean;
  /** Local class overrides for the App Bar's named parts. */
  classNames?: AppBarClassNames;
}

export type AppBarProps = AppBarBaseProps &
  (
    | {
        variant?: "small" | "medium-flexible" | "large-flexible";
        /** The page headline. Flexible bars also render this in their compact row. */
        headline: string;
        /** Optional secondary line of text. */
        subtitle?: string;
        /** Semantic heading element or span. Defaults to h1. */
        headlineAs?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span";
        /** Override wrapping in the expanded row, or in a small App Bar. */
        wrap?: boolean;
        search?: never;
      }
    | {
        variant: "search";
        /** Search entry point, commonly an AppBarSearch or a custom search form. */
        search: React.ReactNode;
        headline?: never;
        subtitle?: never;
        headlineAs?: never;
        wrap?: never;
      }
  );

interface AppBarSearchBaseProps extends Omit<
  React.ComponentProps<"button">,
  "children" | "disabled"
> {
  /** Visible and accessible search label. */
  label: string;
  /** Decorative content at the inline start of the search trigger. */
  leadingIcon?: React.ReactNode;
  /** Decorative content at the inline end of the search trigger. */
  trailingIcon?: React.ReactNode;
  /** Align the label at the start or center it within the search pill. */
  align?: "start" | "center";
}

export type AppBarSearchProps = AppBarSearchBaseProps &
  (
    | { asChild?: false; disabled?: boolean; children?: never }
    | {
        /** Apply the trigger's layout and label to a host such as an anchor. */
        asChild: true;
        /** Single, empty host element, with its own native behavior. */
        children: React.ReactElement;
        disabled?: never;
      }
  );

/** An MD3 40px icon button with a 48px hit area and a 24px glyph. */
export type AppBarIconButtonProps = Omit<IconButtonProps, "size">;
