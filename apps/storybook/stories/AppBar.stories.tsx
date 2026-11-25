import { useId, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import AppBar, {
  AppBarIconButton,
  AppBarSearch,
  type AppBarProps,
  type AppBarScrollBehavior,
} from "@chatool/ui/app-bar";
import Dialog, {
  DialogContent,
  DialogHeadline,
  DialogTrigger,
} from "@chatool/ui/dialog";
import ArrowBackOutlined from "@chatool/icons/ArrowBackOutlined";
import MoreVertOutlined from "@chatool/icons/MoreVertOutlined";
import SearchOutlined from "@chatool/icons/SearchOutlined";
import StarFilled from "@chatool/icons/StarFilled";
import StarOutlined from "@chatool/icons/StarOutlined";

const meta = {
  title: "UI/App Bar",
  component: AppBar,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    variant: "small",
    headline: "Field notes",
    subtitle: "Spring collection",
    headlineAs: "h2",
    align: "start",
    scrollBehavior: "none",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["small", "medium-flexible", "large-flexible", "search"],
    },
    align: { control: "inline-radio", options: ["start", "center"] },
    scrollBehavior: {
      control: "select",
      options: ["none", "pinned", "enter-always", "exit-until-collapsed"],
    },
    safeArea: { control: "boolean" },
    scrolled: { control: "boolean" },
    wrap: { control: "boolean" },
    asChild: { control: false },
    scrollContainer: { control: false },
    classNames: { control: false },
    navigation: { control: false },
    actions: { control: false },
    search: { control: false },
    supportingContent: { control: false },
  },
} satisfies Meta<AppBarProps>;

export default meta;
type Story = StoryObj<AppBarProps>;

const back = (
  <AppBarIconButton asChild aria-label="Back to library">
    <a href="#library">
      <ArrowBackOutlined className="rtl:-scale-x-100" />
    </a>
  </AppBarIconButton>
);

const ExampleActions = () => {
  const [saved, setSaved] = useState(false);

  return (
    <>
      <AppBarIconButton
        aria-label="Save"
        variant="filled"
        selected={saved}
        selectedIcon={<StarFilled />}
        onClick={() => setSaved(!saved)}
      >
        <StarOutlined />
      </AppBarIconButton>
      <AppBarIconButton aria-label="More options" disabled>
        <MoreVertOutlined />
      </AppBarIconButton>
    </>
  );
};

const actions = <ExampleActions />;

const searchLink = (
  <AppBarSearch
    asChild
    align="center"
    label="Search field notes"
    leadingIcon={<SearchOutlined />}
  >
    <a href="#library" />
  </AppBarSearch>
);

const panel =
  "w-[min(560px,calc(100vw-2rem))] min-w-0 rounded-xl border border-outline-variant";

const records = [
  "A morning on Juniper Ridge",
  "Cascade Falls after the rain",
  "Cedar Grove field notes",
  "A loop around Summit Lake",
  "Ferns along the canyon floor",
  "Wildflowers in Pine Meadow",
  "A day at Granite Pass",
  "The banks of Willow Creek",
  "Birdwatching at Eagle Bluff",
];

const ScrollExample = ({
  args,
  behavior = "exit-until-collapsed",
}: {
  args: AppBarProps;
  behavior?: AppBarScrollBehavior;
}) => {
  const id = useId();

  return (
    <section
      id={id}
      aria-label="Field notes scroll area"
      tabIndex={0}
      className={`${panel} h-76 overflow-auto`}
    >
      <AppBar {...args} scrollBehavior={behavior} scrollContainer={id} />
      <ul id="library" className="space-y-2 px-4 py-3">
        {records.map((record) => (
          <li
            key={record}
            className="p-3 rounded-lg bg-surface-container-low text-body-medium"
          >
            {record}
          </li>
        ))}
      </ul>
    </section>
  );
};

export const Playground: Story = {
  args: meta.args,
  render: (args: AppBarProps) => {
    const props: AppBarProps =
      args.variant === "search"
        ? { ...args, navigation: back, actions, search: searchLink }
        : { ...args, navigation: back, actions };
    return <ScrollExample args={props} behavior={args.scrollBehavior} />;
  },
};

export const Variants: Story = {
  render: () => (
    <div
      id="library"
      className={`${panel} divide-y divide-outline-variant overflow-clip`}
    >
      <AppBar
        headline="Field notes"
        headlineAs="h2"
        navigation={back}
        actions={actions}
      />
      <AppBar
        variant="medium-flexible"
        headline="Field notes"
        headlineAs="h2"
        subtitle="Pacific Northwest"
        navigation={back}
        actions={actions}
      />
      <AppBar
        variant="large-flexible"
        align="center"
        headline="Field notes"
        headlineAs="h2"
        subtitle="Pacific Northwest"
        navigation={back}
        actions={actions}
      />
      <AppBar variant="search" navigation={back} search={searchLink} />
    </div>
  ),
};

export const NarrowAndRightToLeft: Story = {
  render: () => (
    <div className="gap-4 grid w-[min(320px,calc(100vw-2rem))]">
      <div className="overflow-clip rounded-xl border border-outline-variant">
        <AppBar
          align="center"
          headline="Library"
          headlineAs="h2"
          actions={actions}
        />
      </div>
      <div className="overflow-clip rounded-xl border border-outline-variant">
        <AppBar
          variant="large-flexible"
          align="center"
          headline="Field notes from the Pacific Northwest"
          headlineAs="h2"
          subtitle="Spring collection"
          navigation={back}
        />
      </div>
      <div className="overflow-clip rounded-xl border border-outline-variant">
        <AppBar
          dir="rtl"
          lang="fa"
          variant="medium-flexible"
          headline="یادداشت‌های سفر"
          headlineAs="h2"
          subtitle="مجموعهٔ بهار"
          navigation={back}
          actions={
            <AppBarIconButton aria-label="ذخیره" variant="tonal">
              <StarOutlined />
            </AppBarIconButton>
          }
        />
      </div>
    </div>
  ),
};

export const WithoutSubtitles: Story = {
  render: () => (
    <div
      id="library"
      className={`${panel} divide-y divide-outline-variant overflow-clip`}
    >
      <AppBar
        variant="medium-flexible"
        headline="Field notes"
        headlineAs="h2"
        navigation={back}
      />
      <AppBar
        variant="large-flexible"
        align="center"
        headline="Field notes"
        headlineAs="h2"
        navigation={back}
      />
    </div>
  ),
};

export const ExitUntilCollapsed: Story = {
  render: () => (
    <ScrollExample
      args={{
        variant: "large-flexible",
        headline: "Field notes",
        subtitle: "Pacific Northwest",
        headlineAs: "h2",
        navigation: back,
        actions,
      }}
    />
  ),
};

export const EnterAlways: Story = {
  render: () => (
    <ScrollExample
      args={{
        headline: "Field notes",
        headlineAs: "h2",
        navigation: back,
        actions,
      }}
      behavior="enter-always"
    />
  ),
};

export const Pinned: Story = {
  render: () => (
    <ScrollExample
      args={{
        headline: "Field notes",
        headlineAs: "h2",
        navigation: back,
        actions,
      }}
      behavior="pinned"
    />
  ),
};

const SearchExample = () => {
  const field = useRef<HTMLInputElement>(null);

  return (
    <div className={`${panel} overflow-clip`}>
      <Dialog>
        <AppBar
          variant="search"
          search={
            <DialogTrigger asChild>
              <AppBarSearch
                label="Search field notes"
                leadingIcon={<SearchOutlined />}
              />
            </DialogTrigger>
          }
          actions={
            <span
              role="img"
              aria-label="Alex Morgan"
              className="me-2 size-8 grid place-items-center rounded-full bg-tertiary-container text-label-medium text-on-tertiary-container"
            >
              AM
            </span>
          }
        />
        <DialogContent initialFocus={field} closeButton>
          <DialogHeadline>Search field notes</DialogHeadline>
          <input
            ref={field}
            type="search"
            aria-label="Search field notes"
            placeholder="Search"
            className="px-5 py-4 w-full rounded-full bg-surface-container-high text-body-large"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export const Search: Story = {
  render: () => <SearchExample />,
};

export const CustomHost: Story = {
  render: () => (
    <div className={`${panel} overflow-clip`}>
      <AppBar
        asChild
        headline="Field notes"
        headlineAs="h2"
        scrolled
        navigation={back}
        supportingContent={
          <p className="px-4 pb-3 text-label-large">Shared collection</p>
        }
      >
        <div />
      </AppBar>
    </div>
  ),
};
