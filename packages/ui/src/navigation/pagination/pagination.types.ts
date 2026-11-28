import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { paginationVariants } from "./pagination.variants";

export interface PaginationMessages {
  /** Default navigation landmark name. */
  navigation: string;
  /** Accessible label for backward navigation. */
  previous: string;
  /** Accessible label for forward navigation. */
  next: string;
  /** Accessible label for a numbered control, using its visible number. */
  page: (number: string) => string;
  /** Visible compact label, using locale-formatted numbers. */
  summary: (page: string, pageCount?: string) => string;
}

export type PaginationClassNames = Partial<
  Record<"list" | "control" | "indicator" | "ellipsis" | "summary", string>
>;

export type PaginationLinkProps = Pick<
  ComponentProps<"a">,
  "aria-current" | "aria-label" | "children" | "className" | "rel"
> & { href: string; "data-slot": "pagination-control" };

type PaginationNavigation =
  | {
      /** Return a URL for a one-based destination, or undefined if unavailable. */
      getPageHref: (page: number) => string | undefined;
      /** Render a router link that forwards every supplied prop to its anchor. */
      renderLink?: (props: PaginationLinkProps) => ReactNode;
      onPageChange?: never;
    }
  | {
      /** Request a one-based destination. Update page when its content is ready. */
      onPageChange: (page: number) => void;
      getPageHref?: never;
      renderLink?: never;
    };

type PaginationPages =
  | {
      /** Total number of pages. Zero hides pagination. */
      pageCount: number;
      /** Switch by container width (default), or choose an explicit layout. */
      layout?: "responsive" | "numbered" | "compact";
      /** Number of pages shown at each end, from 1 to 5. Defaults to 1. */
      boundaryCount?: number;
      /** Number of neighbors on each side of the current page, from 0 to 5. Defaults to 1. */
      siblingCount?: number;
      hasNextPage?: never;
    }
  | {
      /** Whether the next sequential page exists when the total is unknown. */
      hasNextPage: boolean;
      layout?: "compact";
      pageCount?: never;
      boundaryCount?: never;
      siblingCount?: never;
    };

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> &
  VariantProps<typeof paginationVariants> &
  PaginationPages &
  PaginationNavigation & {
    /** Controlled, one-based page number. */
    page: number;
    /** Prevent all navigation. */
    disabled?: boolean;
    /** Mark the landmark busy and prevent navigation while a page is pending. */
    loading?: boolean;
    /** Keep the current page visible for a single-page result set. */
    showOnSinglePage?: boolean;
    /** Locale for display numbers. Defaults to "en". */
    locale?: string;
    /** Translate landmark, control, and compact summary text. */
    messages?: Partial<PaginationMessages>;
    /** Merge classes onto individual parts. */
    classNames?: PaginationClassNames;
  };
