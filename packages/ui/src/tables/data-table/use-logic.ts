"use client";

import { useEffect, useMemo } from "react";

import { useControllableState } from "../../menus/menu/use-controllable-state";
import type {
  DataTableColumn,
  DataTablePage,
  DataTableProps,
} from "./data-table.types";
import {
  getLastPageIndex,
  normalizePage,
  sortRows,
  togglePageSelection,
} from "./model";

const NO_SELECTION: readonly string[] = [];

export const useLogic = <T>({
  rows,
  columns,
  getRowId,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  manualSorting,
  pagination,
  selection,
  loading,
  error,
  locale = "en",
}: DataTableProps<T>) => {
  const server = pagination?.mode === "server";
  const reorderLocally = !server && !manualSorting;
  const [requestedSort, setSort] = useControllableState(
    sortProp,
    defaultSort,
    onSortChange,
  );
  const [requestedPage, setPage] = useControllableState(
    pagination?.state,
    !server && pagination?.defaultState
      ? pagination.defaultState
      : {
          pageIndex: 0,
          pageSize:
            pagination?.pageSizeOptions?.find(
              (size) => Number.isSafeInteger(size) && size > 0,
            ) ?? 10,
        },
    pagination?.onChange,
  );
  const [selectedIds, setSelectedIds] = useControllableState(
    selection?.selectedIds,
    selection?.defaultSelectedIds ?? NO_SELECTION,
    selection?.onChange,
  );
  const selected = useMemo(() => new Set(selectedIds), [selectedIds]);

  const isSortable = (column: DataTableColumn<T>) =>
    column.sort != null && (column.sort !== true || !reorderLocally);
  const activeColumn =
    requestedSort &&
    columns.find(
      (column) => column.id === requestedSort.columnId && isSortable(column),
    );
  const sort = activeColumn ? requestedSort : null;
  const sortBy = activeColumn ? activeColumn.sort : undefined;
  const direction = sort?.direction;
  const orderedRows = useMemo(
    () =>
      reorderLocally && sortBy && sortBy !== true && direction
        ? sortRows(rows, sortBy, direction, locale)
        : rows,
    [direction, locale, reorderLocally, rows, sortBy],
  );

  const { pageIndex: requestedIndex, pageSize } = normalizePage(requestedPage);
  const total = server ? pagination.totalRows : rows.length;
  const lastPage =
    total === undefined ? undefined : getLastPageIndex(total, pageSize);
  // A server page's data belongs to the index supplied by its owner. Local data can be clamped immediately.
  const pageIndex =
    !server && lastPage !== undefined
      ? Math.min(requestedIndex, lastPage)
      : requestedIndex;
  const offset = pageIndex * pageSize;
  const visibleRows =
    pagination && !server
      ? orderedRows.slice(offset, offset + pageSize)
      : orderedRows;
  const bodyRows = visibleRows.map((row) => {
    const id = getRowId(row);
    return {
      row,
      id,
      selectable: !!selection && (selection.isRowSelectable?.(row) ?? true),
    };
  });
  const hasError = error != null && error !== false && error !== "";
  const blocked = !!loading || hasError;
  const eligibleIds = hasError
    ? []
    : bodyRows.filter(({ selectable }) => selectable).map(({ id }) => id);
  const someSelected = eligibleIds.some((id) => selected.has(id));
  const allSelected =
    someSelected && eligibleIds.every((id) => selected.has(id));

  const shouldClamp =
    pagination != null &&
    !server &&
    pagination.state === undefined &&
    pageIndex !== requestedIndex;
  useEffect(() => {
    if (shouldClamp) setPage({ pageIndex, pageSize });
  }, [pageIndex, pageSize, setPage, shouldClamp]);

  const changePage = (next: DataTablePage) => {
    if (next.pageIndex !== requestedIndex || next.pageSize !== pageSize)
      setPage(next);
  };

  return {
    bodyRows,
    sort,
    selected,
    allSelected,
    someSelected,
    hasEligibleRows: eligibleIds.length > 0,
    blocked,
    hasError,
    pageIndex,
    pageSize,
    previousPageIndex: Math.min(pageIndex - 1, lastPage ?? pageIndex - 1),
    canNextPage:
      lastPage === undefined
        ? !!(server && pagination.hasNextPage)
        : pageIndex < lastPage,
    range: {
      from: visibleRows.length ? offset + 1 : 0,
      to: visibleRows.length ? offset + visibleRows.length : 0,
      total,
    },
    isSortable,
    changeSort: (column: DataTableColumn<T>) => {
      if (blocked) return;
      const nextDirection =
        sort?.columnId === column.id
          ? sort.direction === "ascending"
            ? "descending"
            : "ascending"
          : (column.sortFirstDirection ?? "ascending");
      setSort({ columnId: column.id, direction: nextDirection });
      if (pagination && !server) changePage({ pageIndex: 0, pageSize });
    },
    changePage,
    togglePage: () =>
      setSelectedIds(togglePageSelection(selected, eligibleIds)),
    toggleRow: (id: string, checked: boolean) => {
      const next = new Set(selected);
      if (checked) next.add(id);
      else next.delete(id);
      setSelectedIds([...next]);
    },
    clearSelection: () => setSelectedIds([]),
  };
};
