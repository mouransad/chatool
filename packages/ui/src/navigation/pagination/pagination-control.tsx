import type { ReactNode } from "react";
import { cn } from "@chatool/utils";

import Ripple from "../../buttons/ripple";
import type { PaginationLinkProps, PaginationProps } from "./pagination.types";
import {
  PAGINATION_CONTROL,
  PAGINATION_DIRECTION,
  PAGINATION_INDICATOR,
} from "./pagination.variants";

interface PaginationControlProps {
  label: string;
  page?: number;
  current?: boolean;
  rel?: "prev" | "next";
  joinStart?: boolean;
  joinEnd?: boolean;
  disabled: boolean;
  loading: boolean;
  getPageHref: PaginationProps["getPageHref"];
  renderLink: PaginationProps["renderLink"];
  onPageChange: PaginationProps["onPageChange"];
  classNames: PaginationProps["classNames"];
  children: ReactNode;
}

const PaginationControl = ({
  label,
  page,
  current,
  rel,
  joinStart,
  joinEnd,
  disabled,
  loading,
  getPageHref,
  renderLink,
  onPageChange,
  classNames,
  children,
}: PaginationControlProps) => {
  const href = page === undefined ? undefined : getPageHref?.(page);
  const available = page !== undefined && (!getPageHref || !!href);
  const inactive = !available || disabled || loading;
  const props = {
    "data-slot": "pagination-control",
    "aria-label": label,
    "aria-current": current ? "page" : undefined,
    className: cn(PAGINATION_CONTROL, classNames?.control),
  } satisfies Omit<PaginationLinkProps, "href">;

  const indicator = (
    <span
      data-slot="pagination-indicator"
      data-join-start={joinStart || undefined}
      data-join-end={joinEnd || undefined}
      className={cn(
        PAGINATION_INDICATOR,
        rel && PAGINATION_DIRECTION,
        classNames?.indicator,
      )}
    >
      {children}
      {!inactive && (
        <Ripple
          className="motion-reduce:hidden"
          hostSelector='[data-slot="pagination-control"]'
        />
      )}
    </span>
  );

  // Removing the href blocks every form of activation. A stable element and
  // explicit tabindex let focus survive when the adjacent page reaches an edge.
  const inactiveProps = {
    "aria-disabled": inactive || undefined,
    "data-muted": (!current && (!available || disabled)) || undefined,
    tabIndex: !available || disabled ? -1 : undefined,
  };

  if (getPageHref) {
    if (!inactive && href) {
      const linkProps = { ...props, href, rel, children: indicator };
      return renderLink ? renderLink(linkProps) : <a {...linkProps} />;
    }
    return (
      <a
        {...props}
        {...inactiveProps}
        role="link"
        tabIndex={inactiveProps.tabIndex ?? 0}
      >
        {indicator}
      </a>
    );
  }

  return (
    <button
      {...props}
      {...inactiveProps}
      type="button"
      onClick={
        !inactive && !current && page !== undefined && onPageChange
          ? () => onPageChange(page)
          : undefined
      }
    >
      {indicator}
    </button>
  );
};

export default PaginationControl;
