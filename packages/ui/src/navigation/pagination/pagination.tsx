import ChevronLeft from "@chatool/icons/ChevronLeftRounded";
import ChevronRight from "@chatool/icons/ChevronRightRounded";
import { cn } from "@chatool/utils";

import { getPageRange, pageInteger } from "./page-range";
import PaginationControl from "./pagination-control";
import type { PaginationMessages, PaginationProps } from "./pagination.types";
import { PAGINATION_LIST, paginationVariants } from "./pagination.variants";

const defaultMessages: PaginationMessages = {
  navigation: "Pagination",
  previous: "Previous page",
  next: "Next page",
  page: (number) => `Page ${number}`,
  summary: (page, count) =>
    count ? `Page ${page} of ${count}` : `Page ${page}`,
};

const Pagination = ({
  page: requestedPage,
  pageCount,
  hasNextPage,
  layout = "responsive",
  boundaryCount = 1,
  siblingCount = 1,
  getPageHref,
  renderLink,
  onPageChange,
  variant,
  size,
  disabled = false,
  loading = false,
  showOnSinglePage = false,
  locale = "en",
  messages,
  className,
  classNames,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: PaginationProps) => {
  const count = pageCount === undefined ? undefined : pageInteger(pageCount, 0);
  const page = Math.min(
    Math.max(1, pageInteger(requestedPage, 1)),
    count ?? Infinity,
  );
  const previous = page > 1 ? page - 1 : undefined;
  const next =
    page < Number.MAX_SAFE_INTEGER &&
    (count === undefined ? hasNextPage : page < count)
      ? page + 1
      : undefined;
  if (
    count === 0 ||
    (!showOnSinglePage && previous === undefined && next === undefined)
  ) {
    return null;
  }

  const compact = count === undefined || layout === "compact";
  const responsive = !compact && layout === "responsive";
  const numbered = compact
    ? []
    : getPageRange(page, count, boundaryCount, siblingCount);
  const text = { ...defaultMessages, ...messages };
  const numbers = new Intl.NumberFormat(locale, { useGrouping: false });
  const control = {
    disabled,
    loading,
    getPageHref,
    renderLink,
    onPageChange,
    classNames,
  };
  const numberedVisibility = responsive
    ? "hidden @min-[34rem]/chatool-pagination:block"
    : undefined;

  return (
    <nav
      data-slot="pagination"
      aria-label={ariaLabelledBy ? ariaLabel : (ariaLabel ?? text.navigation)}
      aria-labelledby={ariaLabelledBy}
      aria-busy={loading || undefined}
      className={cn(
        paginationVariants({
          variant: variant ?? undefined,
          size: size ?? undefined,
        }),
        className,
      )}
      {...props}
    >
      <ul className={cn(PAGINATION_LIST, classNames?.list)} role="list">
        <li className="me-1">
          <PaginationControl
            {...control}
            label={text.previous}
            page={previous}
            rel="prev"
          >
            <ChevronLeft aria-hidden focusable="false" />
          </PaginationControl>
        </li>
        {(compact || responsive) && (
          <li
            className={
              responsive ? "@min-[34rem]/chatool-pagination:hidden" : undefined
            }
          >
            <span
              aria-current="page"
              data-slot="pagination-summary"
              className={cn(
                "px-2 font-medium inline-block max-w-full wrap-anywhere text-on-surface tabular-nums",
                classNames?.summary,
              )}
            >
              {text.summary(
                numbers.format(page),
                count === undefined ? undefined : numbers.format(count),
              )}
            </span>
          </li>
        )}
        {numbered.map((item, index) => (
          <li
            key={item}
            className={numberedVisibility}
            aria-hidden={typeof item === "string" || undefined}
          >
            {typeof item === "number" ? (
              <PaginationControl
                {...control}
                label={text.page(numbers.format(item))}
                page={item}
                current={item === page}
                joinStart={typeof numbered[index - 1] === "number"}
                joinEnd={typeof numbered[index + 1] === "number"}
              >
                <bdi>{numbers.format(item)}</bdi>
              </PaginationControl>
            ) : (
              <span
                data-slot="pagination-ellipsis"
                className={cn(
                  "min-w-6 inline-flex items-center justify-center text-on-surface-variant",
                  classNames?.ellipsis,
                )}
              >
                …
              </span>
            )}
          </li>
        ))}
        <li className="ms-1">
          <PaginationControl
            {...control}
            label={text.next}
            page={next}
            rel="next"
          >
            <ChevronRight aria-hidden focusable="false" />
          </PaginationControl>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
