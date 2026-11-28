import type * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { type treeViewVariants } from "./tree-view.variants";

export interface TreeViewItem {
  /** Stable identifier, unique across the tree. */
  id: string;
  /** Accessible name and default visible label. Also used for typeahead. */
  label: string;
  /** Nested items. An empty array is a leaf unless hasChildren is true. */
  children?: readonly TreeViewItem[];
  /** Keep the disclosure available while children are being fetched. */
  hasChildren?: boolean;
  /** Show progress while this expanded branch is loading. */
  loading?: boolean;
  /** Disable actions, selection, and expansion on this branch and its descendants. */
  disabled?: boolean;
  /** Exclude this item from selection while leaving its other interactions available. */
  selectable?: boolean;
  /** Secondary text, also exposed as the item's accessible description. */
  supportingText?: string;
  /** Decorative leading content, such as a file or folder icon. */
  icon?: React.ReactNode;
  /** Decorative trailing content, such as a count or a badge. */
  trailing?: React.ReactNode;
  /** Mark the current destination or item independently of selection. */
  current?: React.AriaAttributes["aria-current"];
}

export interface TreeViewRenderState {
  /** Whether this item is selected. */
  selected: boolean;
  /** Whether this branch is expanded. Undefined for leaves. */
  expanded: boolean | undefined;
  /** Whether actions on this item are disabled. */
  disabled: boolean;
  /** One-based level in the tree. */
  level: number;
}

export interface TreeViewClassNames {
  item?: string;
  row?: string;
  group?: string;
  disclosure?: string;
  selectionIndicator?: string;
  icon?: string;
  content?: string;
  label?: string;
  supportingText?: string;
  trailing?: string;
  empty?: string;
}

export interface TreeViewProps
  extends
    Omit<
      React.ComponentProps<"ul">,
      | "children"
      | "role"
      | "tabIndex"
      | "aria-multiselectable"
      | "aria-activedescendant"
      | "aria-orientation"
    >,
    VariantProps<typeof treeViewVariants> {
  /** Hierarchical data. Replace arrays and items when they change. */
  items: readonly TreeViewItem[];
  /** Selection model. Arrow navigation leaves the selection as it was. */
  selectionMode?: "none" | "single" | "multiple";
  /** Expanded branch IDs in controlled mode. */
  expandedIds?: readonly string[];
  /** Initially expanded branch IDs in uncontrolled mode. */
  defaultExpandedIds?: readonly string[];
  /** Receives the next expanded IDs, including requests to open unloaded branches. */
  onExpandedChange?: (ids: string[]) => void;
  /** Selected IDs in controlled mode. Use one ID for single selection. */
  selectedIds?: readonly string[];
  /** Initially selected IDs in uncontrolled mode. */
  defaultSelectedIds?: readonly string[];
  /** Receives the next selected IDs after an interaction. */
  onSelectionChange?: (ids: string[]) => void;
  /** Called on row click or Enter, independent of disclosure and Space selection. */
  onItemAction?: (item: TreeViewItem) => void;
  /** Draw vertical lines aligned with parent disclosures. */
  showGuides?: boolean;
  /** Replace the visible label with non-interactive content. The data label still names the row. */
  renderLabel?: (
    item: TreeViewItem,
    state: TreeViewRenderState,
  ) => React.ReactNode;
  /** Localized live-region announcement for an expanded branch that is loading. */
  getLoadingMessage?: (item: TreeViewItem) => string;
  /** Content shown beside the empty tree. */
  emptyState?: React.ReactNode;
  /** Assign classes to individual tree parts. */
  classNames?: TreeViewClassNames;
}
