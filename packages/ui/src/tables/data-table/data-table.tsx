"use client";

import { useCallback, useId, useMemo, useRef } from "react";
import { cn } from "@chatool/utils";
import ArrowDownward from "@chatool/icons/ArrowDownwardRounded";
import ArrowUpward from "@chatool/icons/ArrowUpwardRounded";
import UnfoldMore from "@chatool/icons/UnfoldMoreRounded";

import Button from "../../buttons/button";
import LinearProgress from "../../loading/linear-progress";
import Checkbox from "../../selection/checkbox";
import Pagination from "./data-table-pagination";
import type { DataTableMessages, DataTableProps } from "./data-table.types";
import {
  ALIGN,
  CELL_PADDING,
  DIVIDER,
  FOCUS,
  HEADER_CELL,
  HEADER_HEIGHT,
  JUSTIFY,
  MOTION,
  ROW,
  SORT_BUTTON,
  dataTableVariants,
} from "./data-table.variants";
import { useLogic } from "./use-logic";
import { useScrollArea } from "./use-scroll-area";

const defaultMessages = (
  format: (value: number) => string,
): DataTableMessages => ({
  sortInstructions: "Use the column heading buttons to sort.",
  selectPage: "Select all rows on this page",
  selectRow: (label) => `Select ${label}`,
  selectedCount: (count) => `${format(count)} selected`,
  clearSelection: "Clear selection",
  rowsPerPage: "Rows per page",
  previousPage: "Previous page",
  nextPage: "Next page",
  range: ({ from, to, total }) => {
    const visible =
      from === to ? format(from) : `${format(from)}–${format(to)}`;
    return total === undefined ? visible : `${visible} of ${format(total)}`;
  },
  empty: "No rows to display.",
  loading: "Loading rows…",
  error: "Could not load rows.",
});

const DataTable = <T,>(props: DataTableProps<T>) => {
  const {
    appearance,
    density,
    caption,
    hideCaption,
    columns,
    toolbar,
    selection,
    pagination,
    stickyHeader = false,
    maxHeight,
    minWidth,
    loading,
    error,
    emptyState,
    locale = "en",
    messages: messageOverrides,
    classNames,
    className,
    tableProps,
    rows: _rows,
    getRowId: _getRowId,
    sort: _sort,
    defaultSort: _defaultSort,
    onSortChange: _onSortChange,
    manualSorting: _manualSorting,
    ...rootProps
  } = props;
  const model = useLogic(props);
  const { scrollRef, scrollable } = useScrollArea(
    stickyHeader,
    model.pageIndex,
    model.pageSize,
    model.sort?.columnId,
    model.sort?.direction,
  );
  const selectPageRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const tableId = tableProps?.id ?? `${id}-table`;
  const captionId = `${id}-caption`;
  const instructionsId = `${id}-instructions`;
  const number = useMemo(() => new Intl.NumberFormat(locale).format, [locale]);
  const messages = { ...defaultMessages(number), ...messageOverrides };
  const sortable = columns.some(model.isSortable);
  const describedBy = [
    tableProps?.["aria-describedby"],
    sortable && instructionsId,
  ]
    .filter(Boolean)
    .join(" ");
  const selectedCount = model.selected.size;
  const rowMessage = model.hasError
    ? error === true
      ? messages.error
      : error
    : loading
      ? messages.loading
      : (emptyState ?? messages.empty);
  const statusMessage =
    model.hasError || loading || !model.bodyRows.length
      ? typeof rowMessage === "string"
        ? rowMessage
        : model.hasError
          ? messages.error
          : messages.empty
      : "";
  const selectPageDisabled = model.blocked || !model.hasEligibleRows;

  // Contextual controls disappear after clearing. Return focus only if the
  // focus was inside the contextual bar, including with a controlled selection.
  const selectionBarRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;
      return () => {
        const document = node.ownerDocument;
        if (!node.contains(document.activeElement)) return;
        queueMicrotask(() => {
          if (
            node.isConnected ||
            document.activeElement !== document.body ||
            !scrollRef.current?.isConnected
          )
            return;
          const pageToggle = selectPageRef.current;
          (pageToggle && !pageToggle.disabled
            ? pageToggle
            : scrollRef.current
          ).focus();
        });
      };
    },
    [scrollRef],
  );

  return (
    <div
      {...rootProps}
      data-slot="data-table"
      className={cn(
        dataTableVariants({
          appearance: appearance ?? "filled",
          density: density ?? "standard",
        }),
        className,
      )}
    >
      {(!hideCaption || toolbar != null) && (
        <div
          data-slot="data-table-toolbar"
          className={cn(
            "min-h-16 gap-x-5 gap-y-2 py-2 flex flex-wrap items-center",
            CELL_PADDING,
            classNames?.toolbar,
          )}
        >
          {!hideCaption && (
            <span
              aria-hidden
              className="min-w-0 flex-1 text-title-large wrap-break-word"
            >
              {caption}
            </span>
          )}
          {toolbar != null && (
            <div className="min-w-0 gap-2 ms-auto flex flex-wrap items-center">
              {toolbar}
            </div>
          )}
        </div>
      )}

      {selection && selectedCount > 0 && (
        <div
          ref={selectionBarRef}
          data-slot="data-table-selection-bar"
          className={cn(
            "min-h-14 gap-2 py-1 flex flex-wrap items-center bg-[var(--md-comp-data-table-selection-color,var(--md-sys-color-secondary-container))] text-[color:var(--md-comp-data-table-selection-text-color,var(--md-sys-color-on-secondary-container))] forced-colors:border-b",
            CELL_PADDING,
            classNames?.selectionBar,
          )}
        >
          <span className="flex-1 text-title-medium">
            {messages.selectedCount(selectedCount)}
          </span>
          {selection.actions?.([...model.selected])}
          <Button
            variant="text"
            className="min-h-12 text-inherit"
            onClick={model.clearSelection}
          >
            {messages.clearSelection}
          </Button>
        </div>
      )}
      {selection && (
        <span role="status" className="sr-only">
          {messages.selectedCount(selectedCount)}
        </span>
      )}
      <span role="status" className="sr-only">
        {statusMessage}
      </span>
      {sortable && (
        <span className="sr-only" id={instructionsId}>
          {messages.sortInstructions}
        </span>
      )}

      <div className="min-w-0 relative">
        {loading && (
          <LinearProgress
            aria-hidden
            shape="flat"
            className="inset-x-0 top-0 pointer-events-none absolute z-20"
          />
        )}
        <div
          ref={scrollRef}
          data-slot="data-table-scroll-area"
          role={scrollable ? "region" : undefined}
          aria-labelledby={scrollable ? captionId : undefined}
          tabIndex={scrollable ? 0 : -1}
          style={{ maxHeight }}
          className={cn("min-w-0 overflow-auto", FOCUS, classNames?.scrollArea)}
        >
          <table
            {...tableProps}
            id={tableId}
            data-slot="data-table-table"
            aria-busy={loading || undefined}
            aria-describedby={describedBy || undefined}
            className={cn(
              "border-spacing-0 w-full border-separate",
              classNames?.table,
              tableProps?.className,
            )}
            style={{ minWidth, ...tableProps?.style }}
          >
            <caption id={captionId} className="sr-only">
              {caption}
            </caption>
            <thead
              data-slot="data-table-head"
              className={cn(
                stickyHeader && "top-0 sticky z-10",
                classNames?.head,
              )}
            >
              <tr className={HEADER_HEIGHT}>
                {selection && (
                  <th
                    scope="col"
                    className={cn(
                      "w-14 text-center",
                      HEADER_CELL,
                      DIVIDER,
                      classNames?.headerCell,
                    )}
                  >
                    <Checkbox
                      ref={selectPageRef}
                      aria-label={messages.selectPage}
                      checked={model.allSelected}
                      indeterminate={model.someSelected && !model.allSelected}
                      disabled={selectPageDisabled}
                      onChange={model.togglePage}
                    />
                  </th>
                )}
                {columns.map((column) => {
                  const alignment =
                    column.align ?? (column.numeric ? "end" : "start");
                  const direction =
                    model.sort?.columnId === column.id
                      ? model.sort.direction
                      : undefined;
                  const canSort = model.isSortable(column);
                  const SortIcon =
                    direction === "ascending"
                      ? ArrowUpward
                      : direction === "descending"
                        ? ArrowDownward
                        : UnfoldMore;

                  return (
                    <th
                      key={column.id}
                      scope="col"
                      aria-sort={direction}
                      aria-label={column.headerLabel}
                      style={{ width: column.width }}
                      className={cn(
                        HEADER_CELL,
                        DIVIDER,
                        ALIGN[alignment],
                        !canSort && CELL_PADDING,
                        column.nowrap ? "whitespace-nowrap" : "wrap-anywhere",
                        classNames?.headerCell,
                        column.headerClassName,
                      )}
                    >
                      {canSort ? (
                        <button
                          type="button"
                          aria-label={column.headerLabel}
                          aria-disabled={model.blocked || undefined}
                          className={cn(
                            SORT_BUTTON,
                            CELL_PADDING,
                            FOCUS,
                            MOTION,
                            ALIGN[alignment],
                            JUSTIFY[alignment],
                            direction &&
                              "text-primary forced-colors:text-[CanvasText]",
                          )}
                          onClick={() => model.changeSort(column)}
                        >
                          {alignment === "end" && (
                            <SortIcon aria-hidden className="size-4 shrink-0" />
                          )}
                          <span className="min-w-0">{column.header}</span>
                          {alignment !== "end" && (
                            <SortIcon aria-hidden className="size-4 shrink-0" />
                          )}
                        </button>
                      ) : (
                        column.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody data-slot="data-table-body" className={classNames?.body}>
              {model.hasError || !model.bodyRows.length ? (
                <tr>
                  <td
                    colSpan={Math.max(1, columns.length + (selection ? 1 : 0))}
                    className={cn(
                      "h-28 py-6 text-center text-body-medium text-on-surface-variant",
                      CELL_PADDING,
                      classNames?.message,
                    )}
                  >
                    {rowMessage}
                  </td>
                </tr>
              ) : (
                model.bodyRows.map(({ id: rowId, row, selectable }) => {
                  const selected = !!selection && model.selected.has(rowId);
                  const border = "group-not-last/data-table-row:border-b";
                  return (
                    <tr
                      key={rowId}
                      data-slot="data-table-row"
                      data-selected={selected || undefined}
                      className={cn(
                        "group/data-table-row",
                        ROW,
                        MOTION,
                        classNames?.row,
                      )}
                    >
                      {selection && (
                        <td
                          className={cn(
                            "text-center align-middle",
                            border,
                            DIVIDER,
                            classNames?.cell,
                          )}
                        >
                          <Checkbox
                            aria-label={messages.selectRow(
                              selection.getRowLabel(row),
                            )}
                            checked={selected}
                            disabled={!!loading || !selectable}
                            onChange={(event) =>
                              model.toggleRow(rowId, event.target.checked)
                            }
                          />
                        </td>
                      )}
                      {columns.map((column) => {
                        const Cell = column.rowHeader ? "th" : "td";
                        return (
                          <Cell
                            key={column.id}
                            scope={column.rowHeader ? "row" : undefined}
                            className={cn(
                              "py-[var(--md-comp-data-table-cell-block-padding,var(--dt-padding))] align-middle",
                              CELL_PADDING,
                              DIVIDER,
                              border,
                              ALIGN[
                                column.align ??
                                  (column.numeric ? "end" : "start")
                              ],
                              column.rowHeader && "font-medium",
                              column.nowrap
                                ? "whitespace-nowrap"
                                : "wrap-anywhere",
                              column.numeric && "tabular-nums",
                              classNames?.cell,
                              column.cellClassName,
                            )}
                          >
                            {column.cell(row)}
                          </Cell>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {pagination && (
        <Pagination
          tableId={tableId}
          page={{ pageIndex: model.pageIndex, pageSize: model.pageSize }}
          pageSizeOptions={pagination.pageSizeOptions}
          previousPageIndex={model.previousPageIndex}
          canNextPage={model.canNextPage}
          loading={!!loading}
          rangeText={messages.range(
            model.hasError ? { ...model.range, from: 0, to: 0 } : model.range,
          )}
          messages={messages}
          formatNumber={number}
          className={classNames?.pagination}
          onChange={model.changePage}
        />
      )}
    </div>
  );
};

export default DataTable;
