import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Search from "@chatool/icons/SearchRounded";
import DataTable, {
  type DataTableColumn,
  type DataTablePage,
  type DataTableProps,
  type DataTableSort,
} from "@chatool/ui/data-table";
import Button from "@chatool/ui/button";
import TextField from "@chatool/ui/text-field";

const inventory = [
  {
    id: "AV",
    name: "Anise hyssop",
    location: "North meadow",
    status: "Ready",
    trays: 32,
    germination: 0.92,
  },
  {
    id: "BG",
    name: "Butterfly milkweed",
    location: "West greenhouse",
    status: "In progress",
    trays: 18,
    germination: 0.76,
  },
  {
    id: "CP",
    name: "California poppy",
    location: "Dry garden",
    status: "Ready",
    trays: 54,
    germination: 0.95,
  },
  {
    id: "FT",
    name: "Foothill penstemon",
    location: "West greenhouse",
    status: "Needs review",
    trays: 8,
    germination: 0.61,
  },
  {
    id: "GM",
    name: "Golden yarrow",
    location: "North meadow",
    status: "Ready",
    trays: 26,
    germination: 0.88,
  },
  {
    id: "LC",
    name: "Lemon bee balm",
    location: "East courtyard",
    status: "In progress",
    trays: 12,
    germination: 0.79,
  },
  {
    id: "MP",
    name: "Marsh marigold",
    location: "Pond beds",
    status: "Ready",
    trays: 23,
    germination: 0.86,
  },
  {
    id: "PR",
    name: "Purple coneflower",
    location: "North meadow",
    status: "Ready",
    trays: 41,
    germination: 0.91,
  },
  {
    id: "RM",
    name: "Rocky Mountain columbine",
    location: "East courtyard",
    status: "Needs review",
    trays: 6,
    germination: null,
  },
  {
    id: "SS",
    name: "Scarlet sage",
    location: "West greenhouse",
    status: "In progress",
    trays: 16,
    germination: 0.83,
  },
  {
    id: "WB",
    name: "Wild bergamot",
    location: "Dry garden",
    status: "Ready",
    trays: 29,
    germination: 0.89,
  },
] as const;

type Seed = (typeof inventory)[number];
type SeedTableProps = DataTableProps<Seed>;

const statusColor = {
  Ready: "bg-tertiary-container text-on-tertiary-container",
  "In progress": "bg-primary-container text-on-primary-container",
  "Needs review": "bg-error-container text-on-error-container",
};

const formatPercent = new Intl.NumberFormat("en", { style: "percent" });

const columns: readonly DataTableColumn<Seed>[] = [
  {
    id: "name",
    header: "Plant",
    rowHeader: true,
    width: "29%",
    cell: (row) => row.name,
    sort: (row) => row.name,
  },
  {
    id: "location",
    header: "Location",
    cell: (row) => row.location,
    sort: (row) => row.location,
  },
  {
    id: "status",
    header: "Status",
    cell: (row) => (
      <span
        className={`px-2.5 py-1 inline-block rounded-full text-label-medium ${statusColor[row.status]}`}
      >
        {row.status}
      </span>
    ),
  },
  {
    id: "trays",
    header: "Trays",
    numeric: true,
    cell: (row) => row.trays,
    sort: (row) => row.trays,
    sortFirstDirection: "descending",
  },
  {
    id: "germination",
    header: "Germination",
    numeric: true,
    cell: (row) =>
      row.germination === null ? (
        <span aria-label="Pending">—</span>
      ) : (
        formatPercent.format(row.germination)
      ),
    sort: (row) => row.germination,
  },
];

const seedTable: SeedTableProps = {
  caption: "Seed inventory",
  getRowId: (row) => row.id,
  columns,
  rows: inventory,
};

const meta = {
  title: "UI/Data Table",
  component: DataTable<Seed>,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    ...seedTable,
    appearance: "filled",
    density: "standard",
    stickyHeader: true,
  },
  argTypes: {
    appearance: { control: "inline-radio", options: ["filled", "outlined"] },
    density: {
      control: "inline-radio",
      options: ["compact", "standard", "comfortable"],
    },
    rows: { control: false },
    columns: { control: false },
    selection: { control: false },
    pagination: { control: false },
  },
} satisfies Meta<SeedTableProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function InventoryTable(args) {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState<DataTablePage>({
      pageIndex: 0,
      pageSize: 5,
    });
    const [rows, setRows] = useState(args.rows);
    const [selection, setSelection] = useState<readonly string[]>([]);
    const filtered = rows.filter((row) =>
      `${row.name} ${row.location} ${row.status}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );

    return (
      <div className="max-w-5xl mx-auto">
        <DataTable
          {...args}
          rows={filtered}
          minWidth={560}
          maxHeight={376}
          pagination={{
            state: page,
            onChange: setPage,
            pageSizeOptions: [5, 10, 25],
          }}
          emptyState={
            query ? "No plants match your search." : "The inventory is empty."
          }
          toolbar={
            <TextField
              type="search"
              variant="outlined"
              label="Find plants"
              leadingIcon={<Search />}
              clearable
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage((current) => ({ ...current, pageIndex: 0 }));
              }}
            />
          }
          selection={{
            selectedIds: selection,
            onChange: setSelection,
            getRowLabel: (row) => row.name,
            isRowSelectable: (row) => row.status !== "Needs review",
            actions: (ids) => (
              <Button
                variant="tonal"
                onClick={() => {
                  setRows((current) =>
                    current.filter((row) => !ids.includes(row.id)),
                  );
                  setSelection([]);
                }}
              >
                Archive plants
              </Button>
            ),
          }}
        />
      </div>
    );
  },
};

export const NarrowAndRtl: Story = {
  render: () => (
    <div className="max-w-sm gap-6 mx-auto grid">
      <DataTable
        {...seedTable}
        caption="Greenhouse inventory"
        appearance="outlined"
        density="compact"
        minWidth={560}
        maxHeight={208}
        stickyHeader
        pagination={{
          defaultState: { pageIndex: 0, pageSize: 3 },
          pageSizeOptions: [],
        }}
      />
      <DataTable
        dir="rtl"
        lang="fa"
        locale="fa"
        appearance="outlined"
        density="comfortable"
        caption="موجودی گلخانه"
        minWidth={340}
        columns={[
          {
            id: "name",
            header: "گیاه",
            rowHeader: true,
            cell: (row) => row.name,
            sort: (row) => row.name,
          },
          {
            id: "count",
            header: "تعداد سینی",
            numeric: true,
            cell: (row) => new Intl.NumberFormat("fa").format(row.trays),
            sort: (row) => row.trays,
          },
        ]}
        rows={[
          { id: "1", name: "اسطوخودوس", trays: 18 },
          { id: "2", name: "آویشن", trays: 25 },
          { id: "3", name: "بومادران", trays: 12 },
        ]}
        getRowId={(row) => row.id}
        pagination={{
          defaultState: { pageIndex: 0, pageSize: 2 },
          pageSizeOptions: [],
        }}
        messages={{
          sortInstructions: "برای مرتب‌سازی، دکمهٔ عنوان ستون را انتخاب کنید.",
          previousPage: "صفحهٔ قبلی",
          nextPage: "صفحهٔ بعدی",
          range: ({ from, to, total }) => {
            const number = new Intl.NumberFormat("fa");
            return `${number.format(from)} تا ${number.format(to)} از ${number.format(total ?? 0)}`;
          },
        }}
      />
    </div>
  ),
};

const remoteColumns: readonly DataTableColumn<Seed>[] = columns.map((column) =>
  column.id === "trays"
    ? { ...column, sort: true }
    : { ...column, sort: undefined },
);

export const ServerPagination: Story = {
  render: function ServerTable() {
    const [request, setRequest] = useState<{
      page: DataTablePage;
      sort: DataTableSort | null;
    }>({
      page: { pageIndex: 0, pageSize: 5 },
      sort: null,
    });
    const [result, setResult] = useState<
      typeof request & { rows: readonly Seed[] }
    >();
    const [fails, setFails] = useState(false);
    const [error, setError] = useState(false);
    const { page, sort } = request;
    const loading = !error && (result?.page !== page || result.sort !== sort);

    useEffect(() => {
      const timer = window.setTimeout(() => {
        if (fails) {
          setError(true);
          return;
        }
        const rows = sort
          ? [...inventory].sort(
              (a, b) =>
                (a.trays - b.trays) * (sort.direction === "ascending" ? 1 : -1),
            )
          : inventory;
        const offset = page.pageIndex * page.pageSize;
        setResult({
          page,
          sort,
          rows: rows.slice(offset, offset + page.pageSize),
        });
        setError(false);
      }, 450);
      return () => window.clearTimeout(timer);
    }, [fails, page, sort]);

    return (
      <div className="max-w-4xl mx-auto">
        <DataTable
          {...seedTable}
          rows={result?.rows ?? []}
          columns={remoteColumns}
          pagination={{
            mode: "server",
            state: result?.page ?? page,
            totalRows: inventory.length,
            pageSizeOptions: [5, 10],
            onChange: (next) => setRequest({ page: next, sort }),
          }}
          sort={result?.sort ?? null}
          onSortChange={(next) =>
            setRequest({ page: { ...page, pageIndex: 0 }, sort: next })
          }
          loading={loading}
          error={
            error && (
              <div className="gap-2 grid justify-items-center">
                <span>The inventory could not be loaded.</span>
                <Button
                  variant="tonal"
                  onClick={() => {
                    setError(false);
                    setFails(false);
                  }}
                >
                  Retry
                </Button>
              </div>
            )
          }
          toolbar={
            <Button
              variant="outlined"
              disabled={loading || error}
              onClick={() => {
                setFails(true);
                setRequest({ page: { ...page }, sort });
              }}
            >
              Simulate a failed request
            </Button>
          }
        />
      </div>
    );
  },
};

export const States: Story = {
  render: () => (
    <div className="max-w-4xl gap-6 mx-auto grid">
      <DataTable {...seedTable} caption="New inventory" rows={[]} />
      <DataTable {...seedTable} caption="Loading inventory" rows={[]} loading />
      <DataTable
        {...seedTable}
        caption="Refreshing inventory"
        rows={inventory.slice(0, 2)}
        loading
      />
    </div>
  ),
};
