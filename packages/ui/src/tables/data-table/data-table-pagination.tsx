"use client";

import { cn } from "@chatool/utils";
import ChevronLeft from "@chatool/icons/ChevronLeftRounded";
import ChevronRight from "@chatool/icons/ChevronRightRounded";
import ExpandMore from "@chatool/icons/KeyboardArrowDownRounded";

import IconButton from "../../buttons/icon-button";
import type { DataTableMessages, DataTablePage } from "./data-table.types";
import { CELL_PADDING, DIVIDER, FOCUS } from "./data-table.variants";

const DEFAULT_PAGE_SIZES = [10, 25, 50];
const NAV_BUTTON =
  "aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:before:hidden forced-colors:aria-disabled:text-[GrayText] forced-colors:aria-disabled:opacity-100";

interface PaginationProps {
  page: DataTablePage;
  pageSizeOptions?: readonly number[];
  previousPageIndex: number;
  canNextPage: boolean;
  loading: boolean;
  rangeText: string;
  messages: DataTableMessages;
  formatNumber: (value: number) => string;
  onChange: (next: DataTablePage) => void;
  className?: string;
  tableId: string;
}

const DataTablePagination = ({
  page,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  previousPageIndex,
  canNextPage,
  loading,
  rangeText,
  messages,
  formatNumber,
  onChange,
  className,
  tableId,
}: PaginationProps) => {
  const { pageIndex, pageSize } = page;
  const sizes = [
    ...new Set(
      pageSizeOptions.filter((size) => Number.isSafeInteger(size) && size > 0),
    ),
  ];
  if (sizes.length && !sizes.includes(pageSize)) sizes.push(pageSize);
  sizes.sort((a, b) => a - b);
  const previousDisabled = loading || pageIndex === 0;
  const nextDisabled = loading || !canNextPage;

  return (
    <div
      data-slot="data-table-pagination"
      className={cn(
        "min-h-14 gap-x-6 gap-y-2 py-1 flex flex-wrap items-center justify-end border-t text-label-medium text-on-surface-variant",
        CELL_PADDING,
        DIVIDER,
        className,
      )}
    >
      {sizes.length > 0 && (
        <label className="gap-x-2 flex flex-wrap items-center">
          {messages.rowsPerPage}
          <span className="relative inline-flex">
            <select
              className={cn(
                "min-h-12 min-w-16 ps-3 pe-8 forced-colors:pe-3 cursor-pointer appearance-none rounded-full border border-outline-variant bg-transparent text-label-large text-on-surface forced-colors:appearance-auto",
                FOCUS,
              )}
              value={pageSize}
              aria-controls={tableId}
              disabled={loading}
              onChange={(event) =>
                onChange({ pageIndex: 0, pageSize: Number(event.target.value) })
              }
            >
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {formatNumber(size)}
                </option>
              ))}
            </select>
            <ExpandMore
              aria-hidden
              className="end-2 inset-y-0 size-5 pointer-events-none absolute my-auto forced-colors:hidden"
            />
          </span>
        </label>
      )}

      <div className="min-w-0 gap-x-2 flex flex-wrap items-center">
        <span role="status" className="tabular-nums">
          {rangeText}
        </span>
        <div className="flex">
          <IconButton
            variant="standard"
            size="s"
            className={NAV_BUTTON}
            aria-label={messages.previousPage}
            aria-controls={tableId}
            aria-disabled={previousDisabled || undefined}
            onClick={() => {
              if (!previousDisabled)
                onChange({ pageIndex: previousPageIndex, pageSize });
            }}
          >
            <ChevronLeft aria-hidden className="rtl:rotate-180" />
          </IconButton>
          <IconButton
            variant="standard"
            size="s"
            className={NAV_BUTTON}
            aria-label={messages.nextPage}
            aria-controls={tableId}
            aria-disabled={nextDisabled || undefined}
            onClick={() => {
              if (!nextDisabled)
                onChange({ pageIndex: pageIndex + 1, pageSize });
            }}
          >
            <ChevronRight aria-hidden className="rtl:rotate-180" />
          </IconButton>
        </div>
      </div>
    </div>
  );
};

export default DataTablePagination;
