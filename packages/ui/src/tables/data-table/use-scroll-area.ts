"use client";

import { useEffect, useRef, useState } from "react";

export const useScrollArea = (
  stickyHeader: boolean,
  pageIndex: number,
  pageSize: number,
  sortColumnId?: string,
  sortDirection?: string,
) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(true);

  useEffect(() => {
    const area = scrollRef.current;
    const table = area?.querySelector<HTMLTableElement>(":scope > table");
    if (!area || !table) return;

    const measure = () => {
      setScrollable(
        area.scrollWidth > area.clientWidth ||
          area.scrollHeight > area.clientHeight,
      );
      const height = stickyHeader
        ? (table.tHead?.getBoundingClientRect().height ?? 0)
        : 0;
      area.style.scrollPaddingBlockStart = `${height}px`;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    observer.observe(table);
    if (table.tHead) observer.observe(table.tHead);
    return () => observer.disconnect();
  }, [stickyHeader]);

  useEffect(() => {
    const area = scrollRef.current;
    if (area) area.scrollTop = 0;
  }, [pageIndex, pageSize, sortColumnId, sortDirection]);

  return { scrollRef, scrollable };
};
