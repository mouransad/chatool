"use client";

import { useCallback, useId } from "react";
import type * as React from "react";
import CheckRounded from "@chatool/icons/CheckRounded";
import ChevronRightRounded from "@chatool/icons/ChevronRightRounded";
import { cn } from "@chatool/utils";

import Spinner from "../../buttons/spinner";
import { type TreeEntry } from "./tree-view-model";
import { type TreeViewProps } from "./tree-view.types";
import {
  TREE_CHEVRON,
  TREE_CONTENT,
  TREE_DISCLOSURE,
  TREE_DISCLOSURE_TARGET,
  TREE_GROUP,
  TREE_GUIDE,
  TREE_ITEM,
  TREE_LABEL,
  TREE_ROW,
  TREE_SELECTION_INDICATOR,
  TREE_SUPPORTING_TEXT,
} from "./tree-view.variants";
import { type useLogic } from "./use-logic";

interface TreeItemProps extends Pick<
  TreeViewProps,
  "classNames" | "renderLabel" | "showGuides"
> {
  entry: TreeEntry;
  logic: ReturnType<typeof useLogic>;
}

const TreeItem = ({
  entry,
  logic,
  classNames,
  renderLabel,
  showGuides,
}: TreeItemProps) => {
  const { item, branch, disabled, level, position, siblings } = entry;
  const { id, label, supportingText, icon, trailing } = item;
  const { registerItem } = logic;
  const descriptionId = useId();
  const ref = useCallback(
    (node: HTMLLIElement | null) => registerItem(id, node),
    [id, registerItem],
  );
  const expanded = branch ? logic.expanded.has(id) : undefined;
  const selectable =
    logic.selectionMode !== "none" && item.selectable !== false;
  const selected = selectable && logic.selected.has(id);
  const multiple = logic.selectionMode === "multiple";
  const loading = expanded && item.loading;
  const interactive = !disabled && (branch || selectable || logic.hasAction);

  return (
    <li
      ref={ref}
      role="treeitem"
      aria-label={label}
      aria-describedby={supportingText ? descriptionId : undefined}
      aria-level={level}
      aria-posinset={position}
      aria-setsize={siblings}
      aria-expanded={expanded}
      aria-disabled={disabled || undefined}
      aria-current={item.current}
      aria-selected={selectable && !multiple ? selected : undefined}
      aria-checked={selectable && multiple ? selected : undefined}
      tabIndex={logic.cursor === id ? 0 : -1}
      data-slot="tree-view-item"
      data-tree-id={id}
      className={cn(TREE_ITEM, classNames?.item)}
      style={{ "--tree-depth": level - 1 } as React.CSSProperties}
      onClick={(event) => logic.onItemClick(event, entry)}
      onPointerDown={(event) => logic.onItemPointerDown(event, entry)}
    >
      <div
        data-slot="tree-view-row"
        data-first={position === 1 || undefined}
        data-last={position === siblings || undefined}
        data-selected={selected || undefined}
        data-current={
          Boolean(item.current && item.current !== "false") || undefined
        }
        data-disabled={disabled || undefined}
        data-interactive={interactive || undefined}
        data-supporting={Boolean(supportingText) || undefined}
        className={cn(TREE_ROW, classNames?.row)}
      >
        <span
          data-slot="tree-view-disclosure-target"
          data-tree-toggle={branch || undefined}
          aria-hidden
          className={TREE_DISCLOSURE_TARGET}
        >
          {branch && (
            <span
              data-slot="tree-view-disclosure"
              data-expanded={expanded || undefined}
              className={cn(TREE_DISCLOSURE, classNames?.disclosure)}
            >
              {loading ? (
                <Spinner className="size-4 motion-reduce:animate-none" />
              ) : (
                <ChevronRightRounded
                  focusable="false"
                  data-expanded={expanded || undefined}
                  className={TREE_CHEVRON}
                />
              )}
            </span>
          )}
        </span>
        {selectable && multiple && (
          <span
            data-slot="tree-view-selection-indicator"
            data-selected={selected || undefined}
            data-disabled={disabled || undefined}
            className={cn(
              TREE_SELECTION_INDICATOR,
              classNames?.selectionIndicator,
            )}
            aria-hidden
          >
            {selected && <CheckRounded focusable="false" className="size-4" />}
          </span>
        )}
        {icon != null && (
          <span
            data-slot="tree-view-icon"
            className={cn(
              "[&>svg]:size-5 flex shrink-0 items-center",
              classNames?.icon,
            )}
            aria-hidden
            inert
          >
            {icon}
          </span>
        )}
        <span
          data-slot="tree-view-content"
          className={cn(TREE_CONTENT, classNames?.content)}
        >
          <span
            data-slot="tree-view-label"
            className={cn(TREE_LABEL, classNames?.label)}
            aria-hidden
          >
            {renderLabel
              ? renderLabel(item, { expanded, disabled, selected, level })
              : label}
          </span>
          {supportingText && (
            <span
              id={descriptionId}
              data-slot="tree-view-supporting-text"
              className={cn(TREE_SUPPORTING_TEXT, classNames?.supportingText)}
            >
              {supportingText}
            </span>
          )}
        </span>
        {trailing != null && (
          <span
            data-slot="tree-view-trailing"
            className={cn("shrink-0 text-label-medium", classNames?.trailing)}
            aria-hidden
            inert
          >
            {trailing}
          </span>
        )}
        {logic.selectionMode === "single" && (
          <span
            data-slot="tree-view-selection-indicator"
            className={cn(
              "size-5 grid shrink-0 place-items-center",
              classNames?.selectionIndicator,
            )}
            aria-hidden
          >
            {selected && <CheckRounded focusable="false" className="size-5" />}
          </span>
        )}
      </div>
      {expanded && (
        <ul
          role="group"
          aria-busy={loading || undefined}
          data-slot="tree-view-group"
          className={cn(
            TREE_GROUP,
            showGuides && entry.children.length > 0 && TREE_GUIDE,
            classNames?.group,
          )}
        >
          {entry.children.map((child) => (
            <TreeItem
              key={child.item.id}
              entry={child}
              logic={logic}
              classNames={classNames}
              renderLabel={renderLabel}
              showGuides={showGuides}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default TreeItem;
