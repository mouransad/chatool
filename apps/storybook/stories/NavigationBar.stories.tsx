import { type ComponentProps, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import NavigationBar, {
  NavigationBarItem,
  type NavigationBarItemProps,
} from "@chatool/ui/navigation-bar";
import Fab from "@chatool/ui/fab";
import HomeFilled from "@chatool/icons/HomeFilled";
import HomeOutlined from "@chatool/icons/HomeOutlined";
import ChatFilled from "@chatool/icons/ChatFilled";
import ChatOutlined from "@chatool/icons/ChatOutlined";
import GroupFilled from "@chatool/icons/GroupFilled";
import GroupOutlined from "@chatool/icons/GroupOutlined";
import NotificationsFilled from "@chatool/icons/NotificationsFilled";
import NotificationsOutlined from "@chatool/icons/NotificationsOutlined";
import PersonFilled from "@chatool/icons/PersonFilled";
import PersonOutlined from "@chatool/icons/PersonOutlined";
import EditFilled from "@chatool/icons/EditFilled";

type Destination = Pick<
  NavigationBarItemProps,
  "icon" | "selectedIcon" | "label" | "badge"
> & { id: string };

const DESTINATIONS: Destination[] = [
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
    badge: 3,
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
  {
    id: "profile",
    label: "Profile",
    icon: <PersonOutlined />,
    selectedIcon: <PersonFilled />,
  },
];

/** A stateful bar: click a destination to move the active indicator. */
const Demo = ({
  count = 4,
  initial = "home",
  ...props
}: ComponentProps<typeof NavigationBar> & {
  count?: number;
  initial?: string;
}) => {
  const [current, setCurrent] = useState(initial);
  return (
    <NavigationBar {...props}>
      {DESTINATIONS.slice(0, count).map(({ id, ...item }) => (
        <NavigationBarItem
          key={id}
          {...item}
          selected={current === id}
          onClick={() => setCurrent(id)}
        />
      ))}
    </NavigationBar>
  );
};

const meta = {
  title: "UI/NavigationBar",
  component: NavigationBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "MD3 Expressive **navigation bar** (the flexible, 64dp bar): 3–5 primary destinations at the bottom of compact and medium windows. Items are vertical in compact windows and horizontal from 600px (`itemLayout`), equal-width or centered (`arrangement`). Selecting a destination grows the active indicator from the center, swaps in the filled icon and sets `aria-current`. A Server Component; Tab and the arrow keys move between items.",
      },
    },
  },
  argTypes: {
    itemLayout: {
      control: "inline-radio",
      options: ["vertical", "horizontal"],
    },
    arrangement: {
      control: "inline-radio",
      options: ["auto", "equal", "centered"],
    },
    position: { table: { disable: true } },
    hideOnScroll: { table: { disable: true } },
    scrollContainer: { table: { disable: true } },
    visible: { control: "boolean" },
    safeArea: { control: "boolean" },
    children: { table: { disable: true } },
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-[18rem] flex-col justify-end bg-surface">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NavigationBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Tweak every prop live. Without `itemLayout` the bar is MD3's adaptive
 * default — resize the canvas across 600px to see items go horizontal.
 */
export const Playground: Story = {
  render: (args) => <Demo {...args} />,
};

/** Compact windows: vertical items in equal-width segments (3–5 items). */
export const Vertical: Story = {
  args: { itemLayout: "vertical" },
  render: (args) => (
    <div className="gap-6 flex flex-col">
      {[3, 4, 5].map((count) => (
        <Demo
          key={count}
          {...args}
          count={count}
          aria-label={`${count} destinations`}
        />
      ))}
    </div>
  ),
};

/**
 * Medium windows: horizontal items inside a 40dp indicator, grouped in the
 * middle — 60 / 70 / 80% of the width for 3 / 4 / 5 items (Compose).
 */
export const Horizontal: Story = {
  args: { itemLayout: "horizontal" },
  render: (args) => (
    <div className="gap-6 flex flex-col">
      {[3, 4, 5].map((count) => (
        <Demo
          key={count}
          {...args}
          count={count}
          aria-label={`${count} destinations`}
        />
      ))}
    </div>
  ),
};

/**
 * `itemLayout` per MD3 window class — resolved by CSS media queries, so it
 * works in Server Components with no flash. Here: horizontal only from the
 * `expanded` class (840px).
 */
export const ResponsiveLayout: Story = {
  args: { itemLayout: { compact: "vertical", expanded: "horizontal" } },
  render: (args) => <Demo {...args} />,
};

/**
 * Badges: `true` is the small dot, a number the large count (`999+` past
 * 999). The badge's text joins the item's accessible name ("Chats, 3").
 */
export const Badges: Story = {
  render: (args) => (
    <NavigationBar {...args}>
      <NavigationBarItem
        label="Home"
        icon={<HomeOutlined />}
        selectedIcon={<HomeFilled />}
        selected
      />
      <NavigationBarItem label="Chats" icon={<ChatOutlined />} badge={3} />
      <NavigationBarItem label="Groups" icon={<GroupOutlined />} badge={1200} />
      <NavigationBarItem
        label="Alerts"
        icon={<NotificationsOutlined />}
        badge
      />
    </NavigationBar>
  ),
};

/**
 * Destinations as links (`href`) or router links (`asChild`). A disabled item
 * is skipped by Tab and the arrow keys.
 */
export const LinksAndDisabled: Story = {
  render: (args) => (
    <NavigationBar {...args}>
      <NavigationBarItem
        href="#home"
        label="Home"
        icon={<HomeOutlined />}
        selectedIcon={<HomeFilled />}
        selected
      />
      <NavigationBarItem asChild label="Chats" icon={<ChatOutlined />}>
        <a href="#chats" />
      </NavigationBarItem>
      <NavigationBarItem
        href="#groups"
        label="Groups"
        icon={<GroupOutlined />}
        disabled
      />
      <NavigationBarItem
        href="#profile"
        label="Profile"
        icon={<PersonOutlined />}
      />
    </NavigationBar>
  ),
};

/**
 * Accessibility: when the visible label is ambiguous, `aria-label` gives the
 * destination a more descriptive name (MD3: "Library" → "Music library").
 * The `<nav>` landmark is named "Main" unless you name it.
 */
export const DescriptiveLabels: Story = {
  render: (args) => (
    <NavigationBar {...args} aria-label="Primary">
      <NavigationBarItem
        label="Home"
        icon={<HomeOutlined />}
        selectedIcon={<HomeFilled />}
        selected
      />
      <NavigationBarItem
        label="People"
        aria-label="People you follow"
        icon={<GroupOutlined />}
      />
      <NavigationBarItem
        label="You"
        aria-label="Your profile"
        icon={<PersonOutlined />}
      />
    </NavigationBar>
  ),
};

/**
 * `hideOnScroll` (MD3: scrolling down can hide the bar, scrolling up reveals
 * it) inside a scrolling pane, with the FAB above the bar as MD3 places it.
 * The bar never hides while it holds focus.
 */
export const HideOnScroll: Story = {
  render: (args) => (
    <div className="relative h-[28rem] overflow-hidden">
      <div id="nav-bar-scroll-demo" className="h-full overflow-y-auto">
        <div className="gap-3 p-4 pb-24 flex flex-col">
          {Array.from({ length: 30 }, (_, index) => (
            <div
              key={index}
              className="rounded-medium p-4 bg-surface-container-low text-body-large"
            >
              Message {index + 1}
            </div>
          ))}
        </div>
      </div>
      <Fab
        icon={<EditFilled />}
        aria-label="Compose"
        size="small"
        className="end-4 bottom-20 absolute"
      />
      <div className="inset-x-0 bottom-0 absolute">
        <Demo {...args} hideOnScroll scrollContainer="#nav-bar-scroll-demo" />
      </div>
    </div>
  ),
};

/** `visible={false}` slides the bar away and makes it inert. */
export const ShowHide: Story = {
  render: function ShowHideStory(args) {
    const [visible, setVisible] = useState(true);
    return (
      <div className="gap-4 flex flex-col">
        <button
          type="button"
          className="mx-4 px-4 py-2 self-start rounded-full bg-primary text-on-primary"
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? "Hide bar" : "Show bar"}
        </button>
        <div className="overflow-hidden">
          <Demo {...args} visible={visible} />
        </div>
      </div>
    );
  },
};
