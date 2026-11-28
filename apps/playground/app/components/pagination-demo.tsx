"use client";

import { useState } from "react";
import Pagination from "@chatool/ui/pagination";

export function PaginationDemo() {
  const [page, setPage] = useState(7);
  const [activityPage, setActivityPage] = useState(1);

  return (
    <div className="gap-5 grid w-full">
      <div className="gap-2 grid">
        <p className="text-body-medium text-on-surface-variant" role="status">
          Showing articles {(page - 1) * 10 + 1}–{page * 10} of 240
        </p>
        <Pagination
          aria-label="Article pages"
          page={page}
          pageCount={24}
          onPageChange={setPage}
        />
      </div>
      <Pagination
        aria-label="Activity pages"
        page={activityPage}
        hasNextPage={activityPage < 4}
        onPageChange={setActivityPage}
        variant="standard"
        size="xs"
      />
    </div>
  );
}
