import type {
  DataTablePage,
  DataTableSortDirection,
  DataTableSortValue,
} from "./data-table.types";

const sortKey = (value: DataTableSortValue) => {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "boolean") return Number(value);
  return value;
};

export const sortRows = <T>(
  rows: readonly T[],
  sort: ((row: T) => DataTableSortValue) | { compare: (a: T, b: T) => number },
  direction: DataTableSortDirection,
  locale: string,
): readonly T[] => {
  const order = direction === "ascending" ? 1 : -1;
  if (typeof sort !== "function") {
    return [...rows].sort((a, b) => order * sort.compare(a, b));
  }

  const collator = new Intl.Collator(locale, {
    numeric: true,
    sensitivity: "base",
  });
  const keyed = rows.map((row) => ({ row, value: sortKey(sort(row)) }));

  keyed.sort(({ value: a }, { value: b }) => {
    if (a == null || Number.isNaN(a))
      return b == null || Number.isNaN(b) ? 0 : 1;
    if (b == null || Number.isNaN(b)) return -1;
    if (typeof a === "string" && typeof b === "string")
      return order * collator.compare(a, b);
    if (typeof a === "string") return order;
    if (typeof b === "string") return -order;
    return a === b ? 0 : order * (a < b ? -1 : 1);
  });

  return keyed.map(({ row }) => row);
};

export const normalizePage = ({
  pageIndex,
  pageSize,
}: DataTablePage): DataTablePage => ({
  pageIndex: Number.isSafeInteger(pageIndex) && pageIndex >= 0 ? pageIndex : 0,
  pageSize: Number.isSafeInteger(pageSize) && pageSize > 0 ? pageSize : 10,
});

export const getLastPageIndex = (total: number, pageSize: number) =>
  Math.max(0, Math.ceil(total / pageSize) - 1);

export const togglePageSelection = (
  current: ReadonlySet<string>,
  pageIds: readonly string[],
) => {
  const allSelected = pageIds.every((id) => current.has(id));
  const next = new Set(current);

  for (const id of pageIds) {
    if (allSelected) next.delete(id);
    else next.add(id);
  }

  return [...next];
};
