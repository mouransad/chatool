"use client";

import { useId } from "react";
import { cn } from "@chatool/utils";

import TreeItem from "./tree-item";
import { type TreeViewItem, type TreeViewProps } from "./tree-view.types";
import { treeViewVariants } from "./tree-view.variants";
import { useLogic } from "./use-logic";

const loadingMessage = (item: TreeViewItem) =>
  `Loading children of ${item.label}`;

const TreeView = ({
  items,
  variant,
  density,
  selectionMode,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  selectedIds,
  defaultSelectedIds,
  onSelectionChange,
  onItemAction,
  showGuides = true,
  renderLabel,
  getLoadingMessage = loadingMessage,
  emptyState = "No items",
  className,
  classNames,
  ref,
  lang,
  dir,
  "aria-describedby": describedBy,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: TreeViewProps) => {
  const logic = useLogic({
    items,
    selectionMode,
    expandedIds,
    defaultExpandedIds,
    onExpandedChange,
    selectedIds,
    defaultSelectedIds,
    onSelectionChange,
    onItemAction,
    ref,
  });
  const empty = logic.roots.length === 0;
  const emptyId = useId();
  const showEmpty = empty && emptyState != null;
  const loading = logic.entries
    .filter(
      ({ item, branch }) =>
        branch && item.loading && logic.expanded.has(item.id),
    )
    .map(({ item }) => getLoadingMessage(item));

  return (
    <>
      <ul
        {...props}
        ref={logic.rootRef}
        role="tree"
        lang={lang}
        dir={dir}
        aria-describedby={describedBy ?? (showEmpty ? emptyId : undefined)}
        aria-multiselectable={selectionMode === "multiple" || undefined}
        tabIndex={empty ? -1 : undefined}
        data-slot="tree-view"
        className={cn(treeViewVariants({ variant, density }), className)}
        onFocus={(event) => {
          onFocus?.(event);
          logic.onFocus(event);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          logic.onBlur(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) logic.onKeyDown(event);
        }}
      >
        {logic.roots.map((entry) => (
          <TreeItem
            key={entry.item.id}
            entry={entry}
            logic={logic}
            classNames={classNames}
            renderLabel={renderLabel}
            showGuides={showGuides}
          />
        ))}
      </ul>
      {showEmpty && (
        <div
          id={emptyId}
          lang={lang}
          dir={dir}
          data-slot="tree-view-empty"
          className={cn(
            "p-4 rounded-md text-body-medium text-on-surface-variant [[data-slot=tree-view]:focus-visible+&]:outline-3 [[data-slot=tree-view]:focus-visible+&]:outline-secondary forced-colors:[[data-slot=tree-view]:focus-visible+&]:outline-[color:CanvasText]",
            classNames?.empty,
          )}
        >
          {emptyState}
        </div>
      )}
      <span
        className="sr-only"
        role="status"
        aria-atomic="true"
        lang={lang}
        dir={dir}
      >
        {loading.join(". ")}
      </span>
    </>
  );
};

export default TreeView;
