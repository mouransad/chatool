import { useState } from "react";
import type * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Menu, {
  ContextMenu,
  ContextMenuTrigger,
  MenuCheckboxItem,
  MenuContent,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  type MenuContentProps,
  type MenuProps,
  type MenuCheckedState,
} from "@chatool/ui/menu";
import Badge from "@chatool/ui/badge";
import Button from "@chatool/ui/button";
import IconButton from "@chatool/ui/icon-button";
import ContentCopyOutlined from "@chatool/icons/ContentCopyOutlined";
import ContentPasteOutlined from "@chatool/icons/ContentPasteOutlined";
import DeleteOutlined from "@chatool/icons/DeleteOutlined";
import DownloadOutlined from "@chatool/icons/DownloadOutlined";
import EditOutlined from "@chatool/icons/EditOutlined";
import FavoriteOutlined from "@chatool/icons/FavoriteOutlined";
import FavoriteFilled from "@chatool/icons/FavoriteFilled";
import FolderOutlined from "@chatool/icons/FolderOutlined";
import HomeOutlined from "@chatool/icons/HomeOutlined";
import InfoOutlined from "@chatool/icons/InfoOutlined";
import KeyboardArrowDownOutlined from "@chatool/icons/KeyboardArrowDownOutlined";
import LinkOutlined from "@chatool/icons/LinkOutlined";
import MoreVertOutlined from "@chatool/icons/MoreVertOutlined";
import OpenInNewOutlined from "@chatool/icons/OpenInNewOutlined";
import RedoOutlined from "@chatool/icons/RedoOutlined";
import SettingsOutlined from "@chatool/icons/SettingsOutlined";
import ShareOutlined from "@chatool/icons/ShareOutlined";
import SortOutlined from "@chatool/icons/SortOutlined";
import StarOutlined from "@chatool/icons/StarOutlined";
import StarFilled from "@chatool/icons/StarFilled";
import UndoOutlined from "@chatool/icons/UndoOutlined";
import VisibilityOutlined from "@chatool/icons/VisibilityOutlined";

type PlaygroundArgs = Pick<
  MenuProps,
  "modal" | "instant" | "focusableWhenDisabled" | "dir"
> &
  Pick<
    MenuContentProps,
    "variant" | "layout" | "density" | "side" | "align" | "sideOffset"
  >;

const meta: Meta<PlaygroundArgs> = {
  title: "UI/Menu",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    variant: "standard",
    layout: "standard",
    density: 0,
    side: "bottom",
    align: "start",
    sideOffset: 0,
    modal: true,
    instant: false,
    focusableWhenDisabled: true,
    dir: "ltr",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["standard", "vibrant"] },
    layout: { control: "inline-radio", options: ["standard", "grouped"] },
    density: { control: "inline-radio", options: [0, -1, -2, -3] },
    side: {
      control: "inline-radio",
      options: ["top", "right", "bottom", "left"],
    },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
    sideOffset: { control: { type: "number", min: 0, max: 32 } },
    modal: { control: "boolean" },
    instant: { control: "boolean" },
    focusableWhenDisabled: { control: "boolean" },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
  },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

const Caption = ({ children }: { children: React.ReactNode }) => (
  <span className="text-label-medium text-on-surface-variant">{children}</span>
);

const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="gap-10 flex flex-wrap items-start">{children}</div>
);

const Column = ({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) => (
  <div className="gap-3 flex flex-col items-center">
    {children}
    <Caption>{caption}</Caption>
  </div>
);

const MoreButton = (props: React.ComponentProps<typeof IconButton>) => (
  <IconButton aria-label="More options" {...props}>
    <MoreVertOutlined />
  </IconButton>
);

/**
 * Every control at once. An icon-button trigger (it keeps MD3's pressed state
 * while open), icons, a keyboard shortcut, a badge, a divider, a focusable
 * disabled item and a submenu. Try the keyboard: ↓ / Enter open, ↑↓ wrap,
 * letters jump (typeahead), → opens the submenu, Escape closes.
 */
export const Playground: Story = {
  render: ({ modal, instant, focusableWhenDisabled, dir, ...content }) => (
    <div dir={dir}>
      <Menu
        modal={modal}
        instant={instant}
        focusableWhenDisabled={focusableWhenDisabled}
        dir={dir}
      >
        <MenuTrigger asChild>
          <MoreButton />
        </MenuTrigger>
        <MenuContent {...content}>
          <MenuGroup>
            <MenuItem leadingIcon={<VisibilityOutlined />}>Preview</MenuItem>
            <MenuItem
              leadingIcon={<ContentCopyOutlined />}
              trailingText="⌘C"
              aria-keyshortcuts="Meta+C"
            >
              Copy
            </MenuItem>
            <MenuSub>
              <MenuSubTrigger
                leadingIcon={<ShareOutlined />}
                badge={<Badge value="New" />}
              >
                Share
              </MenuSubTrigger>
              <MenuSubContent>
                <MenuItem leadingIcon={<LinkOutlined />}>Copy link</MenuItem>
                <MenuItem leadingIcon={<DownloadOutlined />}>Download</MenuItem>
              </MenuSubContent>
            </MenuSub>
          </MenuGroup>
          {content.layout === "standard" && <MenuDivider />}
          <MenuGroup label="Edit">
            <MenuItem leadingIcon={<UndoOutlined />} trailingText="⌘Z">
              Undo
            </MenuItem>
            <MenuItem leadingIcon={<RedoOutlined />} disabled>
              Redo
            </MenuItem>
            <MenuItem leadingIcon={<DeleteOutlined />}>Delete</MenuItem>
          </MenuGroup>
        </MenuContent>
      </Menu>
    </div>
  ),
};

/**
 * MD3's two color mappings. **Standard** (surface-container-low) is
 * utilitarian; **vibrant** (tertiary-container, selected = tertiary) is more
 * expressive — "use sparingly". The selected item morphs to 12dp corners.
 */
export const Variants: Story = {
  render: () => (
    <Frame>
      {(["standard", "vibrant"] as const).map((variant) => (
        <Column key={variant} caption={variant}>
          <Menu>
            <MenuTrigger asChild>
              <Button variant={variant === "vibrant" ? "tonal" : "outlined"}>
                {variant}
              </Button>
            </MenuTrigger>
            <MenuContent variant={variant}>
              <MenuItem leadingIcon={<VisibilityOutlined />}>Item 1</MenuItem>
              <MenuItem
                leadingIcon={<StarOutlined />}
                trailingText="⌘C"
                aria-keyshortcuts="Meta+C"
              >
                Item 2
              </MenuItem>
              <MenuSub>
                <MenuSubTrigger leadingIcon={<EditOutlined />}>
                  Item 3
                </MenuSubTrigger>
                <MenuSubContent>
                  <MenuItem>Sub item 1</MenuItem>
                  <MenuItem>Sub item 2</MenuItem>
                </MenuSubContent>
              </MenuSub>
              <MenuItem
                selected
                leadingIcon={<StarOutlined />}
                selectedLeadingIcon={<StarFilled />}
              >
                Item 4
              </MenuItem>
            </MenuContent>
          </Menu>
        </Column>
      ))}
    </Frame>
  ),
};

/**
 * `layout="grouped"`: every `MenuGroup` is its own surface, 2dp apart, with
 * 16dp outer and 8dp inner corners (Compose's `DropdownMenuGroup`). A group
 * can take its own `variant`. MD3: limit gaps to one or two, and never use
 * them in a scrolling menu.
 */
export const Grouped: Story = {
  render: () => {
    const [checked, setChecked] = useState({
      edit: false,
      settings: true,
      home: false,
      more: false,
    });
    const toggle = (key: keyof typeof checked) => (next: boolean) =>
      setChecked((state) => ({ ...state, [key]: next }));
    return (
      <Menu defaultOpen modal={false}>
        <MenuTrigger asChild>
          <MoreButton />
        </MenuTrigger>
        <MenuContent layout="grouped">
          <MenuGroup label="Modification">
            <MenuCheckboxItem
              leadingIcon={<EditOutlined />}
              supportingText="Edit mode"
              checked={checked.edit}
              onCheckedChange={toggle("edit")}
            >
              Edit
            </MenuCheckboxItem>
            <MenuCheckboxItem
              leadingIcon={<SettingsOutlined />}
              checked={checked.settings}
              onCheckedChange={toggle("settings")}
            >
              Settings
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuGroup label="Navigation">
            <MenuCheckboxItem
              trailingIcon={<HomeOutlined />}
              checked={checked.home}
              onCheckedChange={toggle("home")}
            >
              Home
            </MenuCheckboxItem>
            <MenuCheckboxItem
              leadingIcon={<InfoOutlined />}
              supportingText="Opens menu"
              checked={checked.more}
              onCheckedChange={toggle("more")}
            >
              More options
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuGroup variant="vibrant">
            <MenuItem leadingIcon={<FavoriteOutlined />}>Favorite</MenuItem>
          </MenuGroup>
        </MenuContent>
      </Menu>
    );
  },
};

/**
 * MD3 selection. **Single-select** (`MenuRadioGroup` + `MenuRadioItem`,
 * `menuitemradio`) closes on choice; **multi-select** (`MenuCheckboxItem`,
 * `menuitemcheckbox`) "stays open until the person dismisses the menu". A
 * selected item gets the tertiary container, 12dp corners and a check that
 * expands in — or swaps its icon (`selectedLeadingIcon`). Indeterminate reads
 * as `aria-checked="mixed"`.
 */
export const Selection: Story = {
  render: () => {
    const [sort, setSort] = useState("date");
    const [columns, setColumns] = useState<Record<string, boolean>>({
      name: true,
      size: true,
      kind: false,
    });
    const all = Object.values(columns);
    const allState: MenuCheckedState = all.every(Boolean)
      ? true
      : all.some(Boolean)
        ? "indeterminate"
        : false;
    return (
      <Frame>
        <Column caption={`single-select · ${sort}`}>
          <Menu>
            <MenuTrigger asChild>
              <Button variant="outlined" startIcon={<SortOutlined />}>
                Sort by
              </Button>
            </MenuTrigger>
            <MenuContent>
              <MenuRadioGroup value={sort} onValueChange={setSort}>
                <MenuRadioItem value="name">Name</MenuRadioItem>
                <MenuRadioItem value="date">Date modified</MenuRadioItem>
                <MenuRadioItem value="size">Size</MenuRadioItem>
                <MenuRadioItem value="kind" disabled>
                  Kind
                </MenuRadioItem>
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
        </Column>
        <Column caption="multi-select (stays open)">
          <Menu>
            <MenuTrigger asChild>
              <Button variant="outlined">Columns</Button>
            </MenuTrigger>
            <MenuContent>
              <MenuCheckboxItem
                checked={allState}
                onCheckedChange={(next) =>
                  setColumns({ name: next, size: next, kind: next })
                }
              >
                All columns
              </MenuCheckboxItem>
              <MenuDivider />
              {Object.keys(columns).map((key) => (
                <MenuCheckboxItem
                  key={key}
                  inset
                  checked={columns[key]}
                  onCheckedChange={(next) =>
                    setColumns((state) => ({ ...state, [key]: next }))
                  }
                >
                  {key[0]!.toUpperCase() + key.slice(1)}
                </MenuCheckboxItem>
              ))}
            </MenuContent>
          </Menu>
        </Column>
        <Column caption="icon swap">
          <Menu>
            <MenuTrigger asChild>
              <Button variant="outlined">Reactions</Button>
            </MenuTrigger>
            <MenuContent variant="vibrant">
              <MenuCheckboxItem
                defaultChecked
                leadingIcon={<FavoriteOutlined />}
                selectedLeadingIcon={<FavoriteFilled />}
              >
                Love
              </MenuCheckboxItem>
              <MenuCheckboxItem
                leadingIcon={<StarOutlined />}
                selectedLeadingIcon={<StarFilled />}
              >
                Star
              </MenuCheckboxItem>
            </MenuContent>
          </Menu>
        </Column>
      </Frame>
    );
  },
};

/**
 * Cascading menus (the Compose sample). Submenus open beside their item on
 * hover, click, Enter, Space or →, and close with ← / Escape. **Shape morph**:
 * the menu holding focus keeps 16dp corners while the other relaxes to 8dp,
 * so the active menu is always clear. The trigger of an open submenu keeps
 * the hover layer (MD3 "active").
 */
export const Submenus: Story = {
  render: () => {
    const [bold, setBold] = useState(true);
    const [italic, setItalic] = useState(false);
    const [align, setAlign] = useState("left");
    const [spacing, setSpacing] = useState("1.15");
    return (
      <Menu>
        <MenuTrigger asChild>
          <Button variant="tonal" endIcon={<KeyboardArrowDownOutlined />}>
            Format
          </Button>
        </MenuTrigger>
        <MenuContent>
          <MenuSub>
            <MenuSubTrigger leadingIcon={<EditOutlined />}>Text</MenuSubTrigger>
            <MenuSubContent>
              <MenuCheckboxItem
                checked={bold}
                onCheckedChange={setBold}
                trailingText="⌘B"
              >
                Bold
              </MenuCheckboxItem>
              <MenuCheckboxItem
                checked={italic}
                onCheckedChange={setItalic}
                trailingText="⌘I"
              >
                Italic
              </MenuCheckboxItem>
              <MenuCheckboxItem disabled trailingText="⌘U">
                Underline
              </MenuCheckboxItem>
            </MenuSubContent>
          </MenuSub>
          <MenuSub>
            <MenuSubTrigger leadingIcon={<SortOutlined />}>
              Align
            </MenuSubTrigger>
            <MenuSubContent>
              <MenuRadioGroup value={align} onValueChange={setAlign}>
                {["left", "center", "right", "justify"].map((value) => (
                  <MenuRadioItem
                    key={value}
                    value={value}
                    closeOnSelect={false}
                  >
                    {value[0]!.toUpperCase() + value.slice(1)}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuSubContent>
          </MenuSub>
          <MenuSub>
            <MenuSubTrigger leadingIcon={<FolderOutlined />}>
              Line spacing
            </MenuSubTrigger>
            <MenuSubContent>
              <MenuRadioGroup value={spacing} onValueChange={setSpacing}>
                {["1", "1.15", "1.5", "2"].map((value) => (
                  <MenuRadioItem key={value} value={value}>
                    {value}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
              <MenuDivider />
              <MenuSub>
                <MenuSubTrigger>Custom</MenuSubTrigger>
                <MenuSubContent>
                  <MenuItem>Paragraph spacing…</MenuItem>
                  <MenuItem>Keep with next</MenuItem>
                </MenuSubContent>
              </MenuSub>
            </MenuSubContent>
          </MenuSub>
        </MenuContent>
      </Menu>
    );
  },
};

/**
 * The full MD3 anatomy: leading icon, label, supporting text, badge, trailing
 * text (shortcut — exposed with `aria-keyshortcuts`, hidden from the name),
 * trailing icon, group labels and dividers. `inset` aligns icon-less items.
 */
export const Anatomy: Story = {
  render: () => (
    <Menu defaultOpen modal={false}>
      <MenuTrigger asChild>
        <MoreButton />
      </MenuTrigger>
      <MenuContent>
        <MenuItem leadingIcon={<VisibilityOutlined />}>Item 1</MenuItem>
        <MenuItem
          leadingIcon={<ContentCopyOutlined />}
          trailingIcon={<OpenInNewOutlined />}
        >
          Item 2
        </MenuItem>
        <MenuDivider />
        <MenuItem
          leadingIcon={<EditOutlined />}
          badge={<Badge value="New" />}
          trailingText="⌘E"
        >
          Item 3
        </MenuItem>
        <MenuGroup label="Label text">
          <MenuItem
            leadingIcon={<ContentPasteOutlined />}
            supportingText="Supporting text"
            trailingText="⌘V"
          >
            Item 4
          </MenuItem>
          <MenuItem inset>Inset item</MenuItem>
        </MenuGroup>
      </MenuContent>
    </Menu>
  ),
};

/**
 * MD3 web density: each step takes 4dp off every item (44 → 40 → 36 → 32dp).
 * Submenus inherit their parent's density.
 */
export const Density: Story = {
  render: () => (
    <Frame>
      {([0, -1, -2, -3] as const).map((density) => (
        <Column key={density} caption={`density ${density}`}>
          <Menu>
            <MenuTrigger asChild>
              <Button variant="outlined">Density {density}</Button>
            </MenuTrigger>
            <MenuContent density={density}>
              <MenuItem leadingIcon={<ContentCopyOutlined />}>Copy</MenuItem>
              <MenuItem leadingIcon={<ContentPasteOutlined />}>Paste</MenuItem>
              <MenuItem leadingIcon={<DeleteOutlined />}>Delete</MenuItem>
            </MenuContent>
          </Menu>
        </Column>
      ))}
    </Frame>
  ),
};

/**
 * `ContextMenu`: a secondary click (right click, two-finger tap) or a touch
 * long press opens the same menu at the pointer.
 */
export const Context: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="h-48 w-80 flex items-center justify-center rounded-lg border border-dashed border-outline text-body-medium text-on-surface-variant select-none">
        Right-click here
      </ContextMenuTrigger>
      <MenuContent>
        <MenuItem leadingIcon={<OpenInNewOutlined />}>Open</MenuItem>
        <MenuItem leadingIcon={<EditOutlined />}>Rename</MenuItem>
        <MenuSub>
          <MenuSubTrigger leadingIcon={<ShareOutlined />}>Share</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Copy link</MenuItem>
            <MenuItem>Email</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuDivider />
        <MenuItem leadingIcon={<DeleteOutlined />}>Delete</MenuItem>
      </MenuContent>
    </ContextMenu>
  ),
};

/**
 * Long menus scroll inside the room left in the viewport, with a persistent
 * scrollbar. Separate items with dividers here — never gaps (MD3).
 */
export const Scrolling: Story = {
  render: () => (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="outlined">30 items</Button>
      </MenuTrigger>
      <MenuContent className="max-h-80">
        {Array.from({ length: 30 }, (_, index) => (
          <MenuItem key={index} leadingIcon={<EditOutlined />}>
            Item {index + 1}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  ),
};

/**
 * Items that navigate: `href` renders an `<a>`; `asChild` puts the item on
 * your router's link (its children become the label).
 */
export const Links: Story = {
  render: () => (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="text">Resources</Button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem
          href="https://m3.material.io/components/menus"
          target="_blank"
          rel="noreferrer"
          trailingIcon={<OpenInNewOutlined />}
        >
          MD3 menus
        </MenuItem>
        <MenuItem asChild>
          <a href="#settings">Settings</a>
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
};

/**
 * Disabled items. MD3: "disabled menu items can receive focus but aren't
 * selectable" — the default (`aria-disabled`, still reachable with the arrow
 * keys). `focusableWhenDisabled={false}` skips them instead.
 */
export const Disabled: Story = {
  render: () => (
    <Frame>
      {[true, false].map((focusable) => (
        <Column
          key={String(focusable)}
          caption={focusable ? "focusable (MD3)" : "skipped"}
        >
          <Menu focusableWhenDisabled={focusable}>
            <MenuTrigger asChild>
              <Button variant="outlined">
                {focusable ? "Focusable" : "Skipped"}
              </Button>
            </MenuTrigger>
            <MenuContent>
              <MenuItem leadingIcon={<UndoOutlined />}>Undo</MenuItem>
              <MenuItem leadingIcon={<RedoOutlined />} disabled>
                Redo
              </MenuItem>
              <MenuCheckboxItem defaultChecked disabled>
                Selected + disabled
              </MenuCheckboxItem>
              <MenuItem leadingIcon={<DeleteOutlined />}>Delete</MenuItem>
            </MenuContent>
          </Menu>
        </Column>
      ))}
    </Frame>
  ),
};

/**
 * A select-style menu under a wide trigger (`matchTriggerWidth`): the menu is
 * at least as wide as the trigger and items stretch past the 280dp maximum.
 */
export const MatchTriggerWidth: Story = {
  render: () => {
    const [value, setValue] = useState("Medium");
    return (
      <Menu>
        <MenuTrigger asChild>
          <Button
            variant="outlined"
            className="w-80 justify-between"
            endIcon={<KeyboardArrowDownOutlined />}
          >
            {value}
          </Button>
        </MenuTrigger>
        <MenuContent matchTriggerWidth>
          <MenuRadioGroup value={value} onValueChange={setValue}>
            {["Small", "Medium", "Large"].map((size) => (
              <MenuRadioItem key={size} value={size}>
                {size}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
    );
  },
};

/**
 * Controlled open state, and "desktop menus can open instantly" (`instant`):
 * no scale / fade.
 */
export const ControlledAndInstant: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <Frame>
        <Column caption={`controlled · ${open ? "open" : "closed"}`}>
          <Menu open={open} onOpenChange={setOpen}>
            <MenuTrigger asChild>
              <Button variant="tonal">Controlled</Button>
            </MenuTrigger>
            <MenuContent>
              <MenuItem onSelect={() => setOpen(false)}>Close me</MenuItem>
              <MenuItem closeOnSelect={false}>Keep open</MenuItem>
            </MenuContent>
          </Menu>
        </Column>
        <Column caption="instant">
          <Menu instant>
            <MenuTrigger asChild>
              <Button variant="tonal">Instant</Button>
            </MenuTrigger>
            <MenuContent>
              <MenuItem>No motion</MenuItem>
              <MenuItem>Desktop-dense</MenuItem>
            </MenuContent>
          </Menu>
        </Column>
      </Frame>
    );
  },
};

/**
 * Re-theme with `--md-comp-menu-*` tokens (globally or per menu): here a
 * fully round container, round items and a primary selection.
 */
export const CustomTokens: Story = {
  render: () => (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="outlined">Custom tokens</Button>
      </MenuTrigger>
      <MenuContent className="[--md-comp-menu-container-shape:1.75rem] [--md-comp-menu-item-first-child-shape:1.5rem] [--md-comp-menu-item-last-child-shape:1.5rem] [--md-comp-menu-item-selected-container-color:var(--md-sys-color-primary)] [--md-comp-menu-item-selected-content-color:var(--md-sys-color-on-primary)] [--md-comp-menu-item-selected-shape:1.5rem] [--md-comp-menu-item-shape:1.5rem]">
        <MenuRadioGroup defaultValue="b">
          <MenuRadioItem value="a">Alpha</MenuRadioItem>
          <MenuRadioItem value="b">Bravo</MenuRadioItem>
          <MenuRadioItem value="c">Charlie</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  ),
};

/** Labelled group shorthand + a static label, standalone. */
export const Labels: Story = {
  render: () => (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="outlined">Labels</Button>
      </MenuTrigger>
      <MenuContent>
        <MenuLabel>Recent</MenuLabel>
        <MenuItem inset>Report.pdf</MenuItem>
        <MenuItem inset>Budget.xlsx</MenuItem>
        <MenuDivider />
        <MenuRadioGroup label="Theme" defaultValue="system">
          <MenuRadioItem value="light">Light</MenuRadioItem>
          <MenuRadioItem value="dark">Dark</MenuRadioItem>
          <MenuRadioItem value="system">System</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  ),
};
