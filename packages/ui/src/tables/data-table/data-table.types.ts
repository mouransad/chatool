import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { dataTableVariants } from "./data-table.variants";

export type DataTableSortDirection = "ascending" | "descending";
export type DataTableSort = {
  columnId: string;
  direction: DataTableSortDirection;
};
export type DataTableSortValue =
  | string
  | number
  | Date
  | boolean
  | null
  | undefined;

export interface DataTableColumn<T> {
  /** Stable, unique column ID. */
  id: string;
  /** Visible header content. A sortable header must have an accessible text name. */
  header: ReactNode;
  /** Name for an icon-only or otherwise ambiguous header. */
  headerLabel?: string;
  /** Render the cell, including any links, badges or row actions. */
  cell: (row: T) => ReactNode;
  /** Sort by an unformatted value, supply a comparator, or enable server sorting with true. */
  sort?:
    | ((row: T) => DataTableSortValue)
    | { compare: (a: T, b: T) => number }
    | true;
  /** Direction on first activation. Defaults to ascending. */
  sortFirstDirection?: DataTableSortDirection;
  /** Logical alignment shared by the header and cell. */
  align?: "start" | "center" | "end";
  /** Use tabular figures and end alignment by default. */
  numeric?: boolean;
  /** Render body cells in this column as native row headers. */
  rowHeader?: boolean;
  /** Preferred column width in native table layout. */
  width?: CSSProperties["width"];
  /** Keep content on one line in this column. */
  nowrap?: boolean;
  headerClassName?: string;
  cellClassName?: string;
}

export interface DataTablePage {
  /** Zero-based page index. */
  pageIndex: number;
  pageSize: number;
}

export interface DataTableRange {
  /** One-based first and last visible row. Both are zero for an empty page. */
  from: number;
  to: number;
  /** Undefined when the server has no known total. */
  total: number | undefined;
}

interface DataTablePaginationBase {
  /** Available sizes. An empty array hides the size selector. */
  pageSizeOptions?: readonly number[];
  onChange?: (page: DataTablePage) => void;
}

export type DataTablePagination =
  | (DataTablePaginationBase & {
      mode?: "client";
      state?: DataTablePage;
      defaultState?: DataTablePage;
    })
  | (DataTablePaginationBase & {
      mode: "server";
      state: DataTablePage;
      onChange: (page: DataTablePage) => void;
      /** Total filtered rows. Supply hasNextPage instead when the total is unknown. */
      totalRows?: number;
      /** Whether the next page is available when totalRows is omitted. */
      hasNextPage?: boolean;
    });

export interface DataTableSelection<T> {
  /** Human-readable row name used to label its checkbox. */
  getRowLabel: (row: T) => string;
  isRowSelectable?: (row: T) => boolean;
  /** Controlled selection. IDs may include rows on other pages. */
  selectedIds?: readonly string[];
  defaultSelectedIds?: readonly string[];
  onChange?: (ids: readonly string[]) => void;
  /** Actions in the contextual toolbar. Receives all selected IDs. */
  actions?: (ids: readonly string[]) => ReactNode;
}

export interface DataTableMessages {
  sortInstructions: string;
  selectPage: string;
  selectRow: (rowLabel: string) => string;
  selectedCount: (count: number) => string;
  clearSelection: string;
  rowsPerPage: string;
  previousPage: string;
  nextPage: string;
  range: (range: DataTableRange) => string;
  empty: string;
  loading: string;
  error: string;
}

export type DataTableClassNames = Partial<
  Record<
    | "toolbar"
    | "selectionBar"
    | "scrollArea"
    | "table"
    | "head"
    | "body"
    | "row"
    | "headerCell"
    | "cell"
    | "message"
    | "pagination",
    string
  >
>;

export interface DataTableProps<T>
  extends
    Omit<ComponentProps<"div">, "children" | "title">,
    VariantProps<typeof dataTableVariants> {
  /** Accessible table name. Also shown in the toolbar unless hidden. */
  caption: string;
  hideCaption?: boolean;
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  /** Unique and stable across sorting, filtering, refreshes and pages. */
  getRowId: (row: T) => string;
  /** Persistent controls such as search, filters, and export. */
  toolbar?: ReactNode;
  /** Controlled single-column sort. Pass null for original order. */
  sort?: DataTableSort | null;
  defaultSort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Use the supplied row order. Also enabled automatically in server pagination mode. */
  manualSorting?: boolean;
  selection?: DataTableSelection<T>;
  /** Omit to show every supplied row. */
  pagination?: DataTablePagination;
  stickyHeader?: boolean;
  /** Limit the scroll area, keeping the toolbar and pagination outside it. */
  maxHeight?: CSSProperties["maxHeight"];
  /** Table width below which the scroll area overflows horizontally. */
  minWidth?: CSSProperties["minWidth"];
  /** Show progress. Existing rows stay visible during refresh. */
  loading?: boolean;
  /** Replace the body with a message or recovery controls. Pass true for the default message. */
  error?: ReactNode;
  emptyState?: ReactNode;
  /** Locale for numeric display and string collation. Defaults to en. */
  locale?: string;
  messages?: Partial<DataTableMessages>;
  classNames?: DataTableClassNames;
  /** Native table attributes such as id or aria-describedby. */
  tableProps?: Omit<ComponentProps<"table">, "children">;
}
