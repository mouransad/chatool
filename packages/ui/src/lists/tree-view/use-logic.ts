"use client";

import {
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type * as React from "react";

import { useControllableState } from "../../menus/menu/use-controllable-state";
import {
  canSelect,
  createTreeModel,
  getVisibleAncestor,
  getVisibleTree,
  type TreeEntry,
} from "./tree-view-model";
import { type TreeViewProps } from "./tree-view.types";

const EMPTY_IDS: readonly string[] = [];
const TYPEAHEAD_TIMEOUT = 700;

const setsDiffer = (current: ReadonlySet<string>, next: ReadonlySet<string>) =>
  current.size !== next.size || [...next].some((id) => !current.has(id));

const getSearchCollator = (target: HTMLElement) => {
  const lang = target.closest("[lang]")?.getAttribute("lang");
  const options = { usage: "search", sensitivity: "base" } as const;
  try {
    return new Intl.Collator(lang || undefined, options);
  } catch {
    return new Intl.Collator(undefined, options);
  }
};

export const useLogic = ({
  items,
  selectionMode = "none",
  expandedIds,
  defaultExpandedIds = EMPTY_IDS,
  onExpandedChange,
  selectedIds,
  defaultSelectedIds = EMPTY_IDS,
  onSelectionChange,
  onItemAction,
  ref,
}: Pick<
  TreeViewProps,
  | "items"
  | "selectionMode"
  | "expandedIds"
  | "defaultExpandedIds"
  | "onExpandedChange"
  | "selectedIds"
  | "defaultSelectedIds"
  | "onSelectionChange"
  | "onItemAction"
  | "ref"
>) => {
  const [requestedExpansion, setExpansion] = useControllableState<
    readonly string[]
  >(
    expandedIds,
    defaultExpandedIds,
    onExpandedChange && ((ids) => onExpandedChange([...ids])),
  );
  const [requestedSelection, setSelection] = useControllableState<
    readonly string[]
  >(
    selectedIds,
    defaultSelectedIds,
    onSelectionChange && ((ids) => onSelectionChange([...ids])),
  );
  const model = useMemo(() => createTreeModel(items), [items]);
  const expanded = useMemo(
    () => new Set(requestedExpansion),
    [requestedExpansion],
  );
  const selected = useMemo(() => {
    if (selectionMode === "none") return new Set<string>();
    return new Set(
      selectionMode === "single"
        ? requestedSelection.slice(0, 1)
        : requestedSelection,
    );
  }, [requestedSelection, selectionMode]);
  const { entries, indices } = useMemo(
    () => getVisibleTree(model.roots, expanded),
    [model, expanded],
  );

  const rootRef = useRef<HTMLUListElement>(null);
  useImperativeHandle(ref, () => rootRef.current!, []);
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const registerItem = useCallback((id: string, node: HTMLLIElement | null) => {
    if (!node) return;
    itemRefs.current.set(id, node);
    return () => {
      if (itemRefs.current.get(id) === node) itemRefs.current.delete(id);
    };
  }, []);

  const [lastFocused, setLastFocused] = useState<readonly string[]>(EMPTY_IDS);
  const focusedElement = useRef<HTMLElement | null>(null);
  const lastFocusedId = lastFocused[0];
  const cursor =
    getVisibleAncestor(
      lastFocusedId === undefined ? undefined : model.byId.get(lastFocusedId),
      indices,
    ) ??
    lastFocused.find((id) => indices.has(id)) ??
    entries.find((entry) => canSelect(entry) && selected.has(entry.item.id))
      ?.item.id ??
    entries[0]?.item.id;

  const focusItem = useCallback((id: string | undefined, scroll = true) => {
    const item = id === undefined ? undefined : itemRefs.current.get(id);
    (item ?? rootRef.current)?.focus({ preventScroll: true });
    if (scroll) {
      // The treeitem also contains its descendants. Scroll only its visible row.
      item?.firstElementChild?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  }, []);

  // A commit can remove, move, or hide the focused item without firing blur.
  // Restore the closest visible ancestor while focus still belongs to this tree.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !focusedElement.current) return;
    const active = root.ownerDocument.activeElement;
    if (
      active === root.ownerDocument.body ||
      (active === root && cursor !== undefined)
    ) {
      focusItem(cursor);
    }
  }, [cursor, entries, focusItem]);

  const onFocus = (event: React.FocusEvent<HTMLUListElement>) => {
    const target = event.target;
    const id = target.dataset.treeId;
    if (id === undefined && target !== rootRef.current) return;
    focusedElement.current = target;
    if (id === undefined) return;
    const path: string[] = [];
    for (let entry = model.byId.get(id); entry; entry = entry.parent) {
      path.push(entry.item.id);
    }
    setLastFocused(path);
  };

  const onBlur = (event: React.FocusEvent<HTMLUListElement>) => {
    const { currentTarget, relatedTarget } = event;
    if (currentTarget.contains(relatedTarget)) return;
    resetInput();
    if (relatedTarget) {
      focusedElement.current = null;
      return;
    }
    // Give a simultaneous data update a chance to restore focus first.
    queueMicrotask(() => {
      if (!currentTarget.contains(currentTarget.ownerDocument.activeElement)) {
        focusedElement.current = null;
      }
    });
  };

  const toggleExpansion = (entry: TreeEntry) => {
    if (!entry.branch || entry.disabled) return;
    const id = entry.item.id;
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpansion([...next]);
  };

  const expandSiblings = (entry: TreeEntry) => {
    const next = new Set(expanded);
    for (const sibling of entry.parent?.children ?? model.roots) {
      if (sibling.branch && !sibling.disabled) next.add(sibling.item.id);
    }
    if (setsDiffer(expanded, next)) setExpansion([...next]);
  };

  const commitSelection = (next: ReadonlySet<string>) => {
    if (setsDiffer(selected, next)) setSelection([...next]);
  };

  const range = useRef<{
    anchor: string;
    base: ReadonlySet<string>;
    lastSelection: ReadonlySet<string>;
  } | null>(null);
  const search = useRef({ text: "", time: 0 });
  const pointerOrigin = useRef<string | undefined>(undefined);

  const resetInput = () => {
    range.current = null;
    search.current.text = "";
  };

  const select = (entry: TreeEntry) => {
    if (selectionMode === "none" || !canSelect(entry)) return false;
    const id = entry.item.id;
    const next = new Set(selectionMode === "multiple" ? selected : []);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    commitSelection(next);
    if (selectionMode === "multiple") {
      range.current = { anchor: id, base: next, lastSelection: next };
    }
    return true;
  };

  const selectRange = (from: number, to: number) => {
    const previous =
      range.current && !setsDiffer(selected, range.current.lastSelection)
        ? range.current
        : null;
    const anchor = previous ? indices.get(previous.anchor) : undefined;
    const start = anchor ?? from;
    const base = anchor === undefined ? selected : (previous?.base ?? selected);
    const next = new Set(base);
    for (const entry of entries.slice(
      Math.min(start, to),
      Math.max(start, to) + 1,
    )) {
      if (canSelect(entry)) next.add(entry.item.id);
    }
    range.current = {
      anchor: entries[start]!.item.id,
      base,
      lastSelection: next,
    };
    commitSelection(next);
  };

  const activate = (entry: TreeEntry) => {
    if (entry.disabled) return;
    const didSelect = select(entry);
    if (onItemAction) onItemAction(entry.item);
    else if (!didSelect) toggleExpansion(entry);
  };

  const ownRow = (target: Element, item: HTMLLIElement) =>
    target === item ||
    target.closest("[data-slot=tree-view-row]") === item.firstElementChild;

  const onItemPointerDown = (
    event: React.PointerEvent<HTMLLIElement>,
    entry: TreeEntry,
  ) => {
    if (ownRow(event.target as Element, event.currentTarget)) {
      pointerOrigin.current = cursor ?? entry.item.id;
    }
  };

  const onItemClick = (
    event: React.MouseEvent<HTMLLIElement>,
    entry: TreeEntry,
  ) => {
    const target = event.target as Element;
    if (event.defaultPrevented || !ownRow(target, event.currentTarget)) return;
    const origin = event.detail ? pointerOrigin.current : cursor;
    const previous = origin === undefined ? undefined : indices.get(origin);
    const id = entry.item.id;
    focusItem(id, false);
    search.current.text = "";
    if (entry.disabled) return;

    const disclosure = target.closest("[data-tree-toggle]");
    if (disclosure && event.currentTarget.contains(disclosure)) {
      range.current = null;
      toggleExpansion(entry);
      return;
    }

    if (event.shiftKey && selectionMode === "multiple" && canSelect(entry)) {
      const index = indices.get(id)!;
      selectRange(previous ?? index, index);
      return;
    }

    range.current = null;
    activate(entry);
  };

  const searchFrom = (
    event: React.KeyboardEvent<HTMLUListElement>,
    index: number,
  ) => {
    const key = event.key.normalize();
    if (
      Array.from(key).length !== 1 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    )
      return;
    const collator = getSearchCollator(event.target as HTMLElement);
    const previous = search.current;
    const text =
      event.timeStamp - previous.time < TYPEAHEAD_TIMEOUT ? previous.text : "";
    const repeat =
      text !== "" &&
      [...text].every((char) => collator.compare(char, key) === 0);
    const query = repeat ? key : text + key;
    search.current = { text: query, time: event.timeStamp };
    range.current = null;
    event.preventDefault();

    // Continue matching the current row for a longer prefix. A new or repeated
    // character starts after it, so users can cycle through equivalent labels.
    const start = index + (text && !repeat ? 0 : 1);
    const length = Array.from(query).length;
    for (let offset = 0; offset < entries.length; offset += 1) {
      const candidate = entries[(start + offset) % entries.length]!;
      const prefix = Array.from(candidate.item.label.trimStart().normalize())
        .slice(0, length)
        .join("");
      if (collator.compare(prefix, query) === 0) {
        focusItem(candidate.item.id);
        return;
      }
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const id = (event.target as HTMLElement).dataset?.treeId;
    const index = id === undefined ? undefined : indices.get(id);
    if (index === undefined || event.nativeEvent.isComposing || event.altKey)
      return;

    const entry = entries[index]!;
    const key = event.key;
    const command = event.metaKey || event.ctrlKey;
    const multiple = selectionMode === "multiple";
    const rtl =
      key === "ArrowLeft" || key === "ArrowRight"
        ? getComputedStyle(event.currentTarget).direction === "rtl"
        : false;
    const openKey = rtl ? "ArrowLeft" : "ArrowRight";
    const closeKey = rtl ? "ArrowRight" : "ArrowLeft";
    const vertical = key === "ArrowDown" || key === "ArrowUp";
    const boundary = key === "Home" || key === "End";

    if (command && key.toLowerCase() === "a" && multiple) {
      event.preventDefault();
      resetInput();
      const next = new Set(selected);
      for (const candidate of entries) {
        if (canSelect(candidate)) next.add(candidate.item.id);
      }
      commitSelection(next);
    } else if (
      vertical ||
      (boundary && (!command || (multiple && event.shiftKey)))
    ) {
      event.preventDefault();
      search.current.text = "";
      const last = entries.length - 1;
      const target = boundary
        ? key === "Home"
          ? 0
          : last
        : Math.max(0, Math.min(last, index + (key === "ArrowDown" ? 1 : -1)));

      if (event.shiftKey && multiple) selectRange(index, target);
      else range.current = null;
      focusItem(entries[target]!.item.id);
    } else if (!command && (key === openKey || key === closeKey)) {
      event.preventDefault();
      resetInput();
      if (key === openKey) {
        if (!entry.branch) return;
        if (expanded.has(entry.item.id)) {
          if (entry.children[0]) focusItem(entry.children[0].item.id);
        } else {
          toggleExpansion(entry);
        }
      } else if (
        entry.branch &&
        expanded.has(entry.item.id) &&
        !entry.disabled
      ) {
        toggleExpansion(entry);
      } else if (entry.parent) {
        focusItem(entry.parent.item.id);
      }
    } else if (!command && key === "*") {
      event.preventDefault();
      resetInput();
      if (!event.repeat) expandSiblings(entry);
    } else if (key === " " || (!command && key === "Enter")) {
      event.preventDefault();
      if (event.repeat) return;
      search.current.text = "";
      if (key === " " && event.shiftKey && multiple) {
        selectRange(index, index);
      } else {
        range.current = null;
        if (key === "Enter") activate(entry);
        else if (!select(entry)) toggleExpansion(entry);
      }
    } else {
      searchFrom(event, index);
    }
  };

  return {
    rootRef,
    roots: model.roots,
    entries,
    cursor,
    expanded,
    selected,
    selectionMode,
    hasAction: Boolean(onItemAction),
    registerItem,
    onFocus,
    onBlur,
    onKeyDown,
    onItemPointerDown,
    onItemClick,
  };
};
