"use client";

import { useEffect, useMemo, useState } from "react";
import DescriptionRounded from "@chatool/icons/DescriptionRounded";
import FolderRounded from "@chatool/icons/FolderRounded";
import LockRounded from "@chatool/icons/LockRounded";
import Badge from "@chatool/ui/badge";
import TreeView, { type TreeViewItem } from "@chatool/ui/tree-view";

const folder = <FolderRounded />;
const file = <DescriptionRounded />;
const launchBrief = {
  id: "brief",
  label: "Launch brief",
  supportingText: "Updated today",
  icon: file,
} satisfies TreeViewItem;

const documents: readonly TreeViewItem[] = [
  {
    id: "launch",
    label: "Launch planning",
    icon: folder,
    trailing: <Badge value={3} label="3 documents" color="secondary" />,
    children: [
      launchBrief,
      { id: "copy", label: "Campaign copy", icon: file },
      { id: "checklist", label: "Release checklist", icon: file },
    ],
  },
  {
    id: "research",
    label: "Research",
    icon: folder,
    children: [
      { id: "interviews", label: "Interview notes", icon: file },
      {
        id: "round-two",
        label: "Round two",
        icon: folder,
        children: [{ id: "synthesis", label: "Synthesis", icon: file }],
      },
    ],
  },
];

const archiveItems: readonly TreeViewItem[] = [
  { id: "report", label: "Previous launch report", icon: file },
  { id: "decisions", label: "Decision log", icon: file },
];

const fileDescriptions: Record<string, string> = {
  brief: "The scope, audience, and milestones for the upcoming release.",
  copy: "Draft headlines and launch announcements for the website and newsletter.",
  checklist:
    "The final accessibility, content, and quality checks before publishing.",
  interviews:
    "Notes from sessions with the first round of research participants.",
  synthesis: "Recurring themes from the second round of interviews.",
  report: "Results and lessons from the previous release.",
  decisions: "An archive of product and design decisions.",
};

const selectClass =
  "rounded-full border border-outline-variant bg-surface px-3 py-2 text-label-medium text-on-surface";

const findItem = (
  items: readonly TreeViewItem[],
  id: string,
): TreeViewItem | undefined => {
  for (const item of items) {
    if (item.id === id) return item;
    const match = item.children && findItem(item.children, id);
    if (match) return match;
  }
  return undefined;
};

export const TreeViewDemo = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>(["launch"]);
  const [selectedIds, setSelectedIds] = useState<string[]>(["brief"]);
  const [variant, setVariant] = useState<"segmented" | "standard">("segmented");
  const [density, setDensity] = useState<"comfortable" | "compact">(
    "comfortable",
  );
  const [multiple, setMultiple] = useState(false);
  const [archiveLoaded, setArchiveLoaded] = useState(false);
  const loadingArchive = expandedIds.includes("archive") && !archiveLoaded;

  useEffect(() => {
    if (!loadingArchive) return;
    const timer = window.setTimeout(() => setArchiveLoaded(true), 650);
    return () => window.clearTimeout(timer);
  }, [loadingArchive]);

  const items = useMemo<readonly TreeViewItem[]>(
    () => [
      ...documents,
      {
        id: "archive",
        label: "Archive",
        icon: folder,
        hasChildren: true,
        loading: loadingArchive,
        children: archiveLoaded ? archiveItems : undefined,
      },
      {
        id: "private",
        label: "Restricted folder",
        icon: <LockRounded />,
        disabled: true,
      },
    ],
    [archiveLoaded, loadingArchive],
  );
  const preview =
    selectedIds[0] === undefined ? undefined : findItem(items, selectedIds[0]);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-outline-variant bg-surface text-on-surface">
      <div className="gap-3 px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between border-b border-outline-variant">
        <h3 id="workspace-tree-heading" className="text-title-medium">
          Launch workspace
        </h3>
        <div className="gap-2 flex flex-wrap">
          <select
            aria-label="Tree view style"
            className={selectClass}
            value={variant}
            onChange={(event) =>
              setVariant(
                event.target.value === "standard" ? "standard" : "segmented",
              )
            }
          >
            <option value="segmented">Segmented</option>
            <option value="standard">Standard</option>
          </select>
          <select
            aria-label="Tree view density"
            className={selectClass}
            value={density}
            onChange={(event) =>
              setDensity(
                event.target.value === "compact" ? "compact" : "comfortable",
              )
            }
          >
            <option value="comfortable">Comfortable</option>
            <option value="compact">Compact</option>
          </select>
          <select
            aria-label="Tree view selection"
            className={selectClass}
            value={multiple ? "multiple" : "single"}
            onChange={(event) => {
              const next = event.target.value === "multiple";
              setMultiple(next);
              if (!next) setSelectedIds((ids) => ids.slice(0, 1));
            }}
          >
            <option value="single">Single-select</option>
            <option value="multiple">Multi-select</option>
          </select>
        </div>
      </div>
      <div className="md:grid-cols-[minmax(20.5rem,1fr)_minmax(0,0.9fr)] grid">
        <div className="p-3">
          <TreeView
            aria-labelledby="workspace-tree-heading"
            items={items}
            variant={variant}
            density={density}
            selectionMode={multiple ? "multiple" : "single"}
            expandedIds={expandedIds}
            onExpandedChange={setExpandedIds}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
          />
        </div>
        <div className="min-w-0 p-6 md:border-s md:border-t-0 border-t border-outline-variant bg-surface-container-low">
          {multiple ? (
            <p className="text-title-large" role="status">
              {selectedIds.length} selected
            </p>
          ) : preview ? (
            <>
              <span
                className="mb-5 size-14 [&>svg]:size-7 grid place-items-center rounded-lg bg-tertiary-container text-on-tertiary-container"
                aria-hidden
              >
                {preview.icon}
              </span>
              <h4 className="mb-2 text-headline-small">{preview.label}</h4>
              <p className="max-w-sm text-body-medium text-on-surface-variant">
                {fileDescriptions[preview.id] ??
                  "Browse items in this folder using its chevron."}
              </p>
            </>
          ) : (
            <p className="text-body-medium text-on-surface-variant">
              Select a document to preview it.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
