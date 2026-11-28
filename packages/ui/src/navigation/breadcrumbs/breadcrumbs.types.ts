import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { breadcrumbsVariants } from "./breadcrumbs.variants";

export interface BreadcrumbLocation {
  /** Full, localized page name. */
  label: string;
  /** Optional decorative icon displayed alongside the label. */
  icon?: ReactNode;
}

export interface BreadcrumbItem extends BreadcrumbLocation {
  /** Destination URL of an ancestor page. */
  href: string;
  /** Stable key when URLs are repeated. Defaults to the href. */
  id?: string;
}

export type BreadcrumbLinkProps = Pick<
  ComponentProps<"a">,
  "children" | "className"
> & { href: string; "data-slot"?: "breadcrumb-link" };

export type BreadcrumbsClassNames = Partial<
  Record<
    | "list"
    | "item"
    | "link"
    | "current"
    | "label"
    | "icon"
    | "separator"
    | "overflowTrigger"
    | "overflowContent"
    | "overflowItem",
    string
  >
>;

export interface BreadcrumbsProps
  extends
    Omit<ComponentProps<"nav">, "children">,
    VariantProps<typeof breadcrumbsVariants> {
  /** Linked ancestors in root-to-parent order. An empty array hides the trail. */
  items: readonly BreadcrumbItem[];
  /** The current page, rendered as text at the end of the trail. */
  current: BreadcrumbLocation;
  /** When to collapse the middle levels. Defaults to responsive, below 34rem. */
  collapse?: "responsive" | "always" | "never";
  /** Visible slots when collapsed, including the overflow control and current page. Minimum and default: 4. */
  maxItems?: number;
  /** Decorative separator. Defaults to a direction-aware Material chevron. */
  separator?: ReactNode;
  /** Localized accessible name for the overflow control. */
  overflowLabel?: string;
  /** Render a router link. Forward its props and ref to the underlying anchor. */
  renderLink?: (
    props: BreadcrumbLinkProps,
    item: BreadcrumbItem,
  ) => ReactElement;
  /** Merge classes onto individual parts, including the portalled menu. */
  classNames?: BreadcrumbsClassNames;
}
