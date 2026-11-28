"use client";

import { useState } from "react";
import DataTable, { type DataTableColumn } from "@chatool/ui/data-table";
import TextField from "@chatool/ui/text-field";

const orders = [
  { id: "1042", vendor: "North Field Nursery", items: 18, status: "Delivered" },
  { id: "1043", vendor: "Cedar Seed Co.", items: 36, status: "Dispatched" },
  { id: "1044", vendor: "Meadow Supply", items: 9, status: "Packed" },
  {
    id: "1045",
    vendor: "Greenhouse Cooperative",
    items: 27,
    status: "Delivered",
  },
  { id: "1046", vendor: "North Field Nursery", items: 12, status: "Packed" },
  { id: "1047", vendor: "Meadow Supply", items: 22, status: "Dispatched" },
];

type Order = (typeof orders)[number];

const columns: readonly DataTableColumn<Order>[] = [
  {
    id: "id",
    header: "Order",
    cell: (row) => `#${row.id}`,
    rowHeader: true,
    sort: (row) => Number(row.id),
  },
  {
    id: "vendor",
    header: "Vendor",
    cell: (row) => row.vendor,
    sort: (row) => row.vendor,
  },
  { id: "status", header: "Status", cell: (row) => row.status },
  {
    id: "items",
    header: "Items",
    cell: (row) => row.items,
    numeric: true,
    sort: (row) => row.items,
  },
];

export const DataTableDemo = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState({ pageIndex: 0, pageSize: 3 });
  const rows = orders.filter((order) =>
    order.vendor.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <DataTable
      className="w-full"
      caption="Purchase orders"
      appearance="outlined"
      columns={columns}
      rows={rows}
      getRowId={(row) => row.id}
      defaultSort={{ columnId: "id", direction: "descending" }}
      selection={{ getRowLabel: (row) => `order ${row.id}` }}
      pagination={{ state: page, onChange: setPage, pageSizeOptions: [3, 6] }}
      stickyHeader
      maxHeight={252}
      minWidth={520}
      emptyState="No vendors match your search."
      toolbar={
        <TextField
          label="Find a vendor"
          type="search"
          variant="outlined"
          clearable
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage((current) => ({ ...current, pageIndex: 0 }));
          }}
        />
      }
    />
  );
};
