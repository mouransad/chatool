import { type ComponentProps, type ReactNode, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import NavigationRail, {
  NavigationRailFab,
  NavigationRailItem,
  NavigationRailMenuButton,
  NavigationRailSection,
  type NavigationRailItemProps,
} from "@chatool/ui/navigation-rail";
import IconButton from "@chatool/ui/icon-button";
import HomeFilled from "@chatool/icons/HomeFilled";
import HomeOutlined from "@chatool/icons/HomeOutlined";
import ChatFilled from "@chatool/icons/ChatFilled";
import ChatOutlined from "@chatool/icons/ChatOutlined";
import GroupFilled from "@chatool/icons/GroupFilled";
import GroupOutlined from "@chatool/icons/GroupOutlined";
import NotificationsFilled from "@chatool/icons/NotificationsFilled";
import NotificationsOutlined from "@chatool/icons/NotificationsOutlined";
import StarFilled from "@chatool/icons/StarFilled";
import StarOutlined from "@chatool/icons/StarOutlined";
import FolderFilled from "@chatool/icons/FolderFilled";
import FolderOutlined from "@chatool/icons/FolderOutlined";
import BookmarkFilled from "@chatool/icons/BookmarkFilled";
import BookmarkOutlined from "@chatool/icons/BookmarkOutlined";
import SettingsFilled from "@chatool/icons/SettingsFilled";
import SettingsOutlined from "@chatool/icons/SettingsOutlined";
import EditFilled from "@chatool/icons/EditFilled";
import MenuOutlined from "@chatool/icons/MenuOutlined";

type Destination = Pick<
  NavigationRailItemProps,
  "icon" | "selectedIcon" | "label" | "badge"
> & { id: string };

const PRIMARY: Destination[] = [
  {
    id: "home",
    label: "Home",
    icon: <HomeOutlined />,
    selectedIcon: <HomeFilled />,
  },
  {
    id: "chats",
    label: "Chats",
    icon: <ChatOutlined />,
    selectedIcon: <ChatFilled />,
    badge: 12,
  },
  {
    id: "groups",
    label: "Groups",
    icon: <GroupOutlined />,
    selectedIcon: <GroupFilled />,
  },
  {
    id: "alerts",
    label: "Alerts",
    icon: <NotificationsOutlined />,
    selectedIcon: <NotificationsFilled />,
    badge: true,
  },
];

const SECONDARY: Destination[] = [
  {
    id: "starred",
    label: "Starred",
    icon: <StarOutlined />,
    selectedIcon: <StarFilled />,
  },
  {
    id: "files",
    label: "Shared files",
    icon: <FolderOutlined />,
    selectedIcon: <FolderFilled />,
  },
  {
    id: "saved",
    label: "Saved",
    icon: <BookmarkOutlined />,
    selectedIcon: <BookmarkFilled />,
  },
];

/** A page beside (or under) the rail, so expansion has something to push. */
const Page = ({ children }: { children?: ReactNode }) => (
  <main className="gap-3 p-6 min-w-0 flex flex-1 flex-col">
    <h2 className="text-headline-small text-on-surface">Inbox</h2>
    {children}
    {Array.from({ length: 8 }, (_, index) => (
      <div
        key={index}
        className="rounded-large p-4 bg-surface-container-low text-body-large text-on-surface"
      >
        Conversation {index + 1}
      </div>
    ))}
  </main>
);

type RailArgs = ComponentProps<typeof NavigationRail>;

/** A stateful rail: click destinations; the menu button expands it. */
const Demo = ({
  sections = true,
  fab = true,
  menu = true,
  ...props
}: RailArgs & { sections?: boolean; fab?: boolean; menu?: boolean }) => {
  const [current, setCurrent] = useState("home");
  const item = ({ id, ...rest }: Destination) => (
    <NavigationRailItem
      key={id}
      {...rest}
      selected={current === id}
      onClick={() => setCurrent(id)}
    />
  );
  return (
    <NavigationRail
      header={
        menu || fab ? (
          <>
            {menu ? <NavigationRailMenuButton /> : null}
            {fab ? (
              <NavigationRailFab icon={<EditFilled />} label="New chat" />
            ) : null}
          </>
        ) : undefined
      }
      {...props}
    >
      {PRIMARY.map(item)}
      {sections ? (
        <NavigationRailSection label="Library">
          {SECONDARY.map(item)}
        </NavigationRailSection>
      ) : null}
    </NavigationRail>
  );
};

const meta = {
  title: "UI/NavigationRail",
  component: NavigationRail,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "MD3 Expressive **navigation rail**: primary destinations along the leading edge of medium+ windows, with an optional menu button and FAB. It expands from 96dp to 220–360dp on Compose's default spatial spring — items morph from icon-above-label to icon-beside-label without the icons moving, the FAB becomes an extended FAB, and sections reveal secondary destinations. `modal` expands over the content with a scrim; `hideOnCollapse` hides it until opened. Items, sections and the FAB are Server Components; the rail root and menu button are small client islands.",
      },
    },
  },
  argTypes: {
    expanded: { control: "boolean" },
    defaultExpanded: { control: "boolean" },
    modal: { control: "boolean" },
    hideOnCollapse: { control: "boolean" },
    collapseOnSelect: { control: "boolean" },
    arrangement: {
      control: "inline-radio",
      options: ["top", "center", "bottom"],
    },
    indicator: { control: "inline-radio", options: ["hug", "fill"] },
    color: {
      control: "inline-radio",
      options: ["surface", "surface-container", "transparent"],
    },
    collapsedLabels: { control: "boolean" },
    divider: { control: "boolean" },
    elevated: { control: "boolean" },
    expandedWidth: { control: "text" },
    header: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { onExpandedChange: undefined },
} satisfies Meta<typeof NavigationRail>;

export default meta;
type Story = StoryObj<typeof meta>;

const Frame = ({ children }: { children: ReactNode }) => (
  <div className="flex h-[40rem] overflow-hidden bg-surface">{children}</div>
);

/**
 * Tweak every prop live. Press the menu button to expand: the rail pushes the
 * page, the FAB extends, the "Library" section folds open.
 */
export const Playground: Story = {
  render: (args) => (
    <Frame>
      <Demo {...args} />
      <Page />
    </Frame>
  ),
};

/** Collapsed (96dp) and expanded (fits the widest item, 220–360dp). */
export const CollapsedAndExpanded: Story = {
  render: (args) => (
    <div className="gap-6 p-6 flex h-[40rem] bg-surface-container-lowest">
      <Demo {...args} divider aria-label="Collapsed" />
      <Demo {...args} defaultExpanded divider aria-label="Expanded" />
    </div>
  ),
};

/**
 * MD3 common layouts: destinations only, with a menu, with a FAB, and with
 * both. The menu and FAB always stay top-aligned.
 */
export const HeaderLayouts: Story = {
  render: (args) => (
    <div className="gap-6 p-6 flex h-[36rem] bg-surface-container-lowest">
      <Demo
        {...args}
        menu={false}
        fab={false}
        sections={false}
        aria-label="Plain"
      />
      <Demo {...args} fab={false} sections={false} aria-label="Menu" />
      <Demo {...args} menu={false} sections={false} aria-label="FAB" />
      <Demo {...args} sections={false} aria-label="Menu and FAB" />
    </div>
  ),
};

/** `arrangement`: top (default), center (MD3: easier to reach on tablets), bottom. */
export const Arrangement: Story = {
  render: (args) => (
    <div className="gap-6 p-6 flex h-[36rem] bg-surface-container-lowest">
      {(["top", "center", "bottom"] as const).map((arrangement) => (
        <Demo
          key={arrangement}
          {...args}
          sections={false}
          arrangement={arrangement}
          aria-label={arrangement}
        />
      ))}
    </div>
  ),
};

/**
 * `modal`: expands **over** the page with a scrim (`surface-container`,
 * corner-large, level 2, fast spatial spring). Escape or a scrim press closes
 * it; focus stays inside; choosing a destination collapses it.
 */
export const Modal: Story = {
  args: { modal: true },
  render: (args) => (
    <Frame>
      <Demo {...args} />
      <Page />
    </Frame>
  ),
};

/**
 * `modal` per window class: modal below 840px, standard (pushing the page)
 * from the `expanded` window class up. Resize the canvas to switch.
 */
export const ResponsiveModal: Story = {
  args: { modal: { compact: true, expanded: false } },
  render: (args) => (
    <Frame>
      <Demo {...args} />
      <Page />
    </Frame>
  ),
};

/**
 * `hideOnCollapse`: the modal rail is hidden until opened from your own menu
 * button (e.g. in a top app bar), then slides in from the leading edge.
 */
export const HideOnCollapse: Story = {
  render: function HideOnCollapseStory(args) {
    const [open, setOpen] = useState(false);
    return (
      <Frame>
        <Demo
          {...args}
          modal
          hideOnCollapse
          menu={false}
          expanded={open}
          onExpandedChange={setOpen}
        />
        <Page>
          <div>
            <IconButton
              aria-label="Open navigation"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <MenuOutlined />
            </IconButton>
          </div>
        </Page>
      </Frame>
    );
  },
};

/**
 * Icon-only collapsed rail (`collapsedLabels={false}`): 56 × 56dp indicators;
 * each label stays the accessible name and returns when expanded.
 */
export const IconOnly: Story = {
  args: { collapsedLabels: false },
  render: (args) => (
    <Frame>
      <Demo {...args} />
      <Page />
    </Frame>
  ),
};

/**
 * `indicator="fill"` stretches the expanded indicator across the rail — MD3's
 * option "to more closely resemble the baseline navigation drawer".
 */
export const FillIndicator: Story = {
  args: { indicator: "fill", defaultExpanded: true },
  render: (args) => (
    <Frame>
      <Demo {...args} />
      <Page />
    </Frame>
  ),
};

/** Container fills: `surface` (default), `surface-container`, `transparent`; plus `divider` and `elevated`. */
export const Appearance: Story = {
  render: (args) => (
    <div className="gap-6 p-6 flex h-[30rem] bg-surface-container-lowest">
      <Demo {...args} sections={false} fab={false} aria-label="Surface" />
      <Demo
        {...args}
        sections={false}
        fab={false}
        color="surface-container"
        aria-label="Surface container"
      />
      <Demo
        {...args}
        sections={false}
        fab={false}
        color="transparent"
        divider
        aria-label="Transparent with divider"
      />
      <Demo
        {...args}
        sections={false}
        fab={false}
        elevated
        aria-label="Elevated"
      />
    </div>
  ),
};

/**
 * Destinations as links: `href`, or `asChild` for a router link. Disabled
 * items are skipped by Tab and the arrows.
 */
export const LinksAndDisabled: Story = {
  render: (args) => (
    <Frame>
      <NavigationRail {...args} header={<NavigationRailMenuButton />}>
        <NavigationRailItem
          href="#home"
          label="Home"
          icon={<HomeOutlined />}
          selectedIcon={<HomeFilled />}
          selected
        />
        <NavigationRailItem asChild label="Chats" icon={<ChatOutlined />}>
          <a href="#chats" />
        </NavigationRailItem>
        <NavigationRailItem
          href="#groups"
          label="Groups"
          icon={<GroupOutlined />}
          disabled
        />
        <NavigationRailItem
          href="#settings"
          label="Settings"
          aria-label="App settings"
          icon={<SettingsOutlined />}
          selectedIcon={<SettingsFilled />}
        />
      </NavigationRail>
      <Page />
    </Frame>
  ),
};
