import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import DescriptionRounded from "@chatool/icons/DescriptionRounded";
import FolderRounded from "@chatool/icons/FolderRounded";
import LockRounded from "@chatool/icons/LockRounded";
import TreeView, { type TreeViewItem } from "@chatool/ui/tree-view";

const folder = <FolderRounded />;
const documentIcon = <DescriptionRounded />;
const items: TreeViewItem[] = [
  {
    id: "projects",
    label: "Projects",
    icon: folder,
    trailing: "3",
    children: [
      {
        id: "brief",
        label: "Design brief",
        supportingText: "Edited today",
        icon: documentIcon,
      },
      { id: "notes", label: "Design notes", icon: documentIcon },
      {
        id: "deliverables",
        label: "Deliverables",
        icon: folder,
        children: [{ id: "final", label: "Release files", icon: documentIcon }],
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    icon: folder,
    children: [{ id: "interviews", label: "Interviews", icon: documentIcon }],
  },
  {
    id: "private",
    label: "Private archive",
    icon: <LockRounded />,
    disabled: true,
  },
];

const meta = {
  title: "UI/Tree View",
  component: TreeView,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="max-w-md p-3 mx-auto w-full rounded-xl bg-surface text-on-surface">
        <Story />
      </div>
    ),
  ],
  args: {
    items,
    "aria-label": "Workspace files",
    variant: "segmented",
    density: "comfortable",
    selectionMode: "single",
    defaultExpandedIds: ["projects"],
    defaultSelectedIds: ["brief"],
    showGuides: true,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["segmented", "standard"] },
    density: { control: "inline-radio", options: ["comfortable", "compact"] },
    selectionMode: {
      control: "inline-radio",
      options: ["none", "single", "multiple"],
    },
    showGuides: { control: "boolean" },
    items: { control: false },
  },
} satisfies Meta<typeof TreeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Standard: Story = {
  args: {
    variant: "standard",
    density: "compact",
    selectionMode: "none",
    showGuides: false,
  },
};

export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const projects = canvas.getByRole("treeitem", { name: "Projects" });
    const brief = canvas.getByRole("treeitem", { name: "Design brief" });
    const notes = canvas.getByRole("treeitem", { name: "Design notes" });
    const deliverables = canvas.getByRole("treeitem", { name: "Deliverables" });

    await expect(brief).toHaveAttribute("tabindex", "0");
    brief.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(notes).toHaveFocus();
    await expect(brief).toHaveAttribute("aria-selected", "true");
    await expect(notes).not.toHaveAttribute("aria-expanded");
    await userEvent.keyboard(" ");
    await expect(notes).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}{ArrowRight}{ArrowRight}");
    await expect(
      canvas.getByRole("treeitem", { name: "Release files" }),
    ).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await expect(deliverables).toHaveFocus();
    await expect(deliverables).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Home}de");
    await expect(brief).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await expect(projects).toHaveFocus();
    await expect(projects).toHaveAttribute("aria-expanded", "false");
    await expect(
      canvas.queryByRole("treeitem", { name: "Design brief" }),
    ).not.toBeInTheDocument();
    await userEvent.keyboard("*");
    await expect(projects).toHaveAttribute("aria-expanded", "true");
    await expect(
      canvas.getByRole("treeitem", { name: "Research" }),
    ).toHaveAttribute("aria-expanded", "true");
  },
};

export const MultipleSelection: Story = {
  args: { selectionMode: "multiple", defaultSelectedIds: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole("tree");
    const projects = canvas.getByRole("treeitem", { name: "Projects" });
    const brief = canvas.getByRole("treeitem", { name: "Design brief" });
    const notes = canvas.getByRole("treeitem", { name: "Design notes" });
    await expect(tree).toHaveAttribute("aria-multiselectable", "true");
    projects.focus();
    await userEvent.keyboard("{ArrowDown} {Shift>}{ArrowDown}{/Shift}");
    await expect(brief).toHaveAttribute("aria-checked", "true");
    await expect(notes).toHaveFocus();
    await expect(notes).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{Shift>}{ArrowUp}{/Shift}");
    await expect(notes).toHaveAttribute("aria-checked", "false");

    const disclosure = projects.querySelector("[data-tree-toggle]")!;
    await userEvent.click(disclosure);
    await expect(projects).toHaveAttribute("aria-expanded", "false");
    await expect(projects).toHaveAttribute("aria-checked", "false");
    await userEvent.keyboard("{Control>}a{/Control}");
    await expect(projects).toHaveAttribute("aria-checked", "true");
    const disabled = canvas.getByRole("treeitem", { name: "Private archive" });
    await expect(disabled).toHaveAttribute("aria-checked", "false");
    await userEvent.keyboard("{End} {Enter}");
    await expect(disabled).toHaveFocus();
    await expect(disabled).toHaveAttribute("aria-checked", "false");
    await userEvent.click(disclosure);
    await expect(
      canvas.getByRole("treeitem", { name: "Design brief" }),
    ).toHaveAttribute("aria-checked", "true");
  },
};

export const ControlledExpansion: Story = {
  render: function Controlled(args) {
    const [expandedIds, setExpandedIds] = useState<string[]>(["projects"]);
    return (
      <>
        <button
          type="button"
          className="mb-3 px-4 py-2 rounded-full bg-primary text-on-primary"
          onClick={() => setExpandedIds([])}
        >
          Collapse all
        </button>
        <TreeView
          {...args}
          expandedIds={expandedIds}
          onExpandedChange={setExpandedIds}
        />
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const brief = canvas.getByRole("treeitem", { name: "Design brief" });
    brief.focus();
    canvas.getByRole("button", { name: "Collapse all" }).click();
    const projects = canvas.getByRole("treeitem", { name: "Projects" });
    await expect(projects).toHaveAttribute("aria-expanded", "false");
    await expect(projects).toHaveFocus();
    await expect(
      canvas.getByRole("tree").querySelectorAll("[tabindex='0']"),
    ).toHaveLength(1);
  },
};

export const ItemActions: Story = {
  args: {
    selectionMode: "none",
    defaultSelectedIds: [],
    onItemAction: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const projects = canvas.getByRole("treeitem", { name: "Projects" });
    const brief = canvas.getByRole("treeitem", { name: "Design brief" });
    brief.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onItemAction).toHaveBeenCalledWith(
      expect.objectContaining({ id: "brief" }),
    );
    await userEvent.click(projects.querySelector("[data-tree-toggle]")!);
    await expect(projects).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{End}{Enter}");
    await expect(args.onItemAction).toHaveBeenCalledTimes(1);
  },
};

export const LoadingChildren: Story = {
  render: function RemoteFolder() {
    const [expandedIds, setExpandedIds] = useState<string[]>([]);
    const [loaded, setLoaded] = useState(false);
    const loading = expandedIds.includes("archive") && !loaded;

    useEffect(() => {
      if (!loading) return;
      const timer = window.setTimeout(() => setLoaded(true), 600);
      return () => window.clearTimeout(timer);
    }, [loading]);

    return (
      <TreeView
        aria-label="Archived files"
        items={[
          {
            id: "archive",
            label: "Archive",
            icon: folder,
            hasChildren: true,
            loading,
            children: loaded
              ? [{ id: "report", label: "Annual report", icon: documentIcon }]
              : undefined,
          },
        ]}
        expandedIds={expandedIds}
        onExpandedChange={setExpandedIds}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const archive = canvas.getByRole("treeitem", { name: "Archive" });
    archive.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(within(archive).getByRole("group")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    const report = await canvas.findByRole("treeitem", {
      name: "Annual report",
    });
    await expect(archive).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(report).toHaveFocus();
  },
};

export const RightToLeft: Story = {
  args: {
    dir: "rtl",
    lang: "fa",
    "aria-label": "پرونده‌ها",
    defaultExpandedIds: [],
    defaultSelectedIds: [],
    density: "compact",
    items: [
      {
        id: "documents",
        label: "اسناد پروژه",
        icon: folder,
        children: [
          { id: "agenda", label: "دستور جلسهٔ بعدی", icon: documentIcon },
        ],
      },
      { id: "archive", label: "بایگانی", icon: folder },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const branch = canvas.getByRole("treeitem", { name: "اسناد پروژه" });
    branch.focus();
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await expect(
      canvas.getByRole("treeitem", { name: "دستور جلسهٔ بعدی" }),
    ).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await expect(branch).toHaveFocus();
    await expect(branch).toHaveAttribute("aria-expanded", "false");
  },
};

export const Empty: Story = {
  args: {
    items: [],
    "aria-describedby": "empty-workspace",
    emptyState: (
      <p
        id="empty-workspace"
        className="p-4 text-body-medium text-on-surface-variant"
      >
        No files in this workspace.
      </p>
    ),
  },
};
