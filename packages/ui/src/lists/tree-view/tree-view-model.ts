import { type TreeViewItem } from "./tree-view.types";

export interface TreeEntry {
  item: TreeViewItem;
  parent?: TreeEntry;
  children: TreeEntry[];
  branch: boolean;
  disabled: boolean;
  level: number;
  position: number;
  siblings: number;
}

export const createTreeModel = (items: readonly TreeViewItem[]) => {
  const byId = new Map<string, TreeEntry>();
  const visit = (
    siblings: readonly TreeViewItem[],
    parent?: TreeEntry,
  ): TreeEntry[] =>
    siblings.map((item, index) => {
      if (byId.has(item.id)) {
        throw new Error(
          `TreeView item IDs must be unique. Duplicate ID: "${item.id}".`,
        );
      }

      const entry: TreeEntry = {
        item,
        parent,
        children: [],
        branch: Boolean(item.children?.length || item.hasChildren),
        disabled: Boolean(parent?.disabled || item.disabled),
        level: (parent?.level ?? 0) + 1,
        position: index + 1,
        siblings: siblings.length,
      };

      byId.set(item.id, entry);
      entry.children = item.children ? visit(item.children, entry) : [];
      return entry;
    });

  return { roots: visit(items), byId };
};

export const getVisibleTree = (
  roots: readonly TreeEntry[],
  expanded: ReadonlySet<string>,
) => {
  const entries: TreeEntry[] = [];
  const indices = new Map<string, number>();
  const visit = (siblings: readonly TreeEntry[]) => {
    for (const entry of siblings) {
      indices.set(entry.item.id, entries.length);
      entries.push(entry);
      if (expanded.has(entry.item.id)) visit(entry.children);
    }
  };

  visit(roots);
  return { entries, indices };
};

export const getVisibleAncestor = (
  entry: TreeEntry | undefined,
  indices: ReadonlyMap<string, number>,
) => {
  let ancestor = entry;
  while (ancestor && !indices.has(ancestor.item.id)) {
    ancestor = ancestor.parent;
  }
  return ancestor?.item.id;
};

export const canSelect = (entry: TreeEntry) =>
  !entry.disabled && entry.item.selectable !== false;
