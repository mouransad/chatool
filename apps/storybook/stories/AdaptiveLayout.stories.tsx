import { useLayoutEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ArrowBackRounded from "@chatool/icons/ArrowBackRounded";
import ArrowForwardRounded from "@chatool/icons/ArrowForwardRounded";
import FolderRounded from "@chatool/icons/FolderRounded";
import AdaptiveLayout, {
  AdaptiveFeed,
  type AdaptiveLayoutProps,
  type AdaptivePane,
} from "@chatool/ui/adaptive-layout";
import Button from "@chatool/ui/button";

const meta = {
  title: "UI/Adaptive Layout",
  component: AdaptiveLayout,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    children: null,
    appearance: "tonal",
    pattern: "list-detail",
    twoPaneAt: "expanded",
    overflow: "switch",
    animate: true,
  },
  argTypes: {
    pattern: {
      control: "inline-radio",
      options: ["list-detail", "supporting-pane", "split"],
    },
    twoPaneAt: {
      control: "inline-radio",
      options: ["medium", "expanded", "large"],
    },
    overflow: { control: "inline-radio", options: ["switch", "stack"] },
    appearance: { control: "inline-radio", options: ["plain", "tonal"] },
    inset: { control: "inline-radio", options: ["material", "none"] },
    children: { control: false },
    secondary: { control: false },
    tertiary: { control: false },
    activePane: { control: false },
  },
} satisfies Meta<AdaptiveLayoutProps>;

export default meta;
type Story = StoryObj<typeof meta>;

const projects = [
  {
    name: "Wayfinding",
    type: "Maps & signage",
    description:
      "A signage system for the garden paths, entrances, and quiet spaces. The first review covers how visitors choose a route from the main gate.",
    action: "Test the first route with visitors.",
    notes:
      "Keep the entrance map and directional signs at the same reading height.",
    color: "bg-primary-container text-on-primary-container",
  },
  {
    name: "Seed library",
    type: "Packaging",
    description:
      "A set of tactile labels for sharing saved seeds. Each packet tells growers when to plant and how to bring the next harvest back to the library.",
    action: "Print a small batch of the label set.",
    notes: "Check the minimum text size on the smallest packet.",
    color: "bg-tertiary-container text-on-tertiary-container",
  },
  {
    name: "Seasonal journal",
    type: "Editorial",
    description:
      "A field journal for collecting observations about the garden as it changes. The first edition follows the arrival of spring.",
    action: "Review the spring edition with the gardeners.",
    notes: "Leave enough room for handwritten notes and sketches.",
    color: "bg-secondary-container text-on-secondary-container",
  },
  {
    name: "Volunteer handbook",
    type: "Onboarding",
    description:
      "A practical guide to the garden's tools, shared spaces, and first-day tasks for new volunteers.",
    action: "Run through the guide during the next orientation.",
    notes:
      "Show where to find protective equipment before introducing the tools.",
    color: "bg-primary-container text-on-primary-container",
  },
];

const compactBack =
  "[display:var(--md-comp-adaptive-layout-single-pane-display)]";
const backIcon = <ArrowBackRounded className="rtl:-scale-x-100" />;
const forwardIcon = <ArrowForwardRounded className="rtl:-scale-x-100" />;

const StudioLibrary = (args: AdaptiveLayoutProps) => {
  const [selected, setSelected] = useState<number>();
  const [active, setActive] = useState<AdaptivePane>("primary");
  const source = useRef<HTMLElement | null>(null);
  const list = useRef<HTMLHeadingElement>(null);
  const detail = useRef<HTMLHeadingElement>(null);
  const notes = useRef<HTMLHeadingElement>(null);
  const selectedButton = useRef<HTMLButtonElement>(null);
  const project = selected === undefined ? undefined : projects[selected];
  const switchPanes = args.overflow !== "stack";

  const visit = (pane: AdaptivePane, trigger: HTMLElement) => {
    source.current = trigger;
    setActive(pane);
  };

  useLayoutEffect(() => {
    const trigger = source.current;
    source.current = null;
    if (!trigger || trigger.getClientRects().length) return;

    const targets = {
      primary: selectedButton.current ?? list.current,
      secondary: detail.current,
      tertiary: notes.current,
    };
    targets[active]?.focus();
  }, [active, selected]);

  return (
    <main
      className="py-4 sm:py-6 min-h-dvh bg-surface text-on-surface"
      dir={args.dir}
    >
      <AdaptiveLayout
        {...args}
        activePane={active}
        secondary={
          <article className="space-y-6 p-4 @min-[600px]/chatool-layout:p-6">
            {switchPanes && (
              <Button
                variant="text"
                startIcon={backIcon}
                className={compactBack}
                onClick={(event) => visit("primary", event.currentTarget)}
              >
                All projects
              </Button>
            )}
            <header className="space-y-2">
              {project && (
                <p className="text-label-large text-primary">{project.type}</p>
              )}
              <h2 ref={detail} tabIndex={-1} className="text-headline-medium">
                {project?.name ?? "Choose a project"}
              </h2>
              <p className="max-w-prose text-body-large text-on-surface-variant">
                {project?.description ??
                  "Select a project from the studio library to see its brief and review notes."}
              </p>
            </header>
            {project && (
              <>
                <div
                  className={`min-h-44 gap-2 p-6 flex flex-col justify-end rounded-xl ${project.color}`}
                >
                  <h3 className="text-title-medium">Next milestone</h3>
                  <p className="max-w-prose text-headline-small">
                    {project.action}
                  </p>
                </div>
                {switchPanes && (
                  <Button
                    variant="tonal"
                    endIcon={forwardIcon}
                    className="@min-[1600px]/chatool-layout:hidden"
                    onClick={(event) => visit("tertiary", event.currentTarget)}
                  >
                    Review notes
                  </Button>
                )}
              </>
            )}
          </article>
        }
        tertiary={
          <aside className="space-y-4 p-4 @min-[600px]/chatool-layout:p-6">
            {switchPanes && active === "tertiary" && (
              <Button
                variant="text"
                startIcon={backIcon}
                className="@min-[1600px]/chatool-layout:hidden"
                onClick={(event) => visit("secondary", event.currentTarget)}
              >
                Project brief
              </Button>
            )}
            <h2 ref={notes} tabIndex={-1} className="text-title-large">
              Review notes
            </h2>
            <p className="max-w-prose text-body-large text-on-surface-variant">
              {project?.notes ??
                "Notes for the selected project will appear here."}
            </p>
          </aside>
        }
      >
        <section className="space-y-5 p-4 @min-[600px]/chatool-layout:p-6">
          <header className="space-y-1">
            <h1 ref={list} tabIndex={-1} className="text-headline-medium">
              Studio library
            </h1>
            <p className="text-body-medium text-on-surface-variant">
              {projects.length} garden design projects
            </p>
          </header>
          <ul className="space-y-2" role="list">
            {projects.map(({ name, type, color }, index) => (
              <li key={name}>
                <button
                  ref={selected === index ? selectedButton : undefined}
                  aria-current={selected === index || undefined}
                  className="min-h-16 gap-3 px-3 py-2 flex w-full items-center rounded-lg text-start hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-current:bg-secondary-container aria-current:text-on-secondary-container"
                  onClick={(event) => {
                    setSelected(index);
                    visit("secondary", event.currentTarget);
                  }}
                >
                  <span
                    className={`size-10 grid shrink-0 place-items-center rounded-full ${color}`}
                  >
                    <FolderRounded aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-title-medium">{name}</span>
                    <span className="block text-body-small text-on-surface-variant">
                      {type}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </AdaptiveLayout>
    </main>
  );
};

export const ListDetail: Story = {
  render: (args) => <StudioLibrary {...args} />,
};

export const SupportingPane: Story = {
  args: { pattern: "supporting-pane", overflow: "stack", animate: false },
  render: (args) => (
    <main className="py-6 min-h-dvh bg-surface text-on-surface">
      <AdaptiveLayout
        {...args}
        secondary={
          <aside className="space-y-4 p-6">
            <h2 className="text-title-large">Before the print run</h2>
            <ul role="list" className="gap-2 grid">
              {[
                "Check the labels in daylight",
                "Proofread the planting instructions",
                "Print a sample on recycled paper",
              ].map((task) => (
                <li key={task}>
                  <label className="min-h-12 gap-3 px-4 py-2 flex cursor-pointer items-center rounded-lg bg-surface-container text-body-medium">
                    <input
                      type="checkbox"
                      className="size-5 shrink-0 accent-primary"
                    />
                    {task}
                  </label>
                </li>
              ))}
            </ul>
          </aside>
        }
      >
        <article className="space-y-6 p-6">
          <header className="space-y-2">
            <p className="text-label-large text-primary">Packaging</p>
            <h1 className="text-headline-large">Seed library</h1>
            <p className="max-w-prose text-body-large text-on-surface-variant">
              {projects[1].description}
            </p>
          </header>
          <div className="min-h-48 p-6 flex flex-col justify-end rounded-xl bg-tertiary-container text-on-tertiary-container">
            <h2 className="text-title-medium">Next milestone</h2>
            <p className="text-headline-small">{projects[1].action}</p>
          </div>
        </article>
      </AdaptiveLayout>
    </main>
  ),
};

export const Feed: Story = {
  render: () => (
    <main className="max-w-360 space-y-6 px-4 py-6 sm:px-6 mx-auto min-h-dvh bg-surface text-on-surface">
      <h1 className="text-headline-large">Garden projects</h1>
      <AdaptiveFeed>
        {projects.map(({ name, type, description, color }) => (
          <article
            key={name}
            className="overflow-hidden rounded-xl bg-surface-container-low"
          >
            <header
              className={`min-h-32 gap-1 p-5 flex flex-col justify-end rounded-xl ${color}`}
            >
              <p className="text-label-large">{type}</p>
              <h2 className="text-headline-small">{name}</h2>
            </header>
            <p className="p-5 text-body-medium text-on-surface-variant">
              {description}
            </p>
          </article>
        ))}
      </AdaptiveFeed>
    </main>
  ),
};

export const EmbeddedRtl: Story = {
  args: { dir: "rtl", animate: false },
  render: (args) => (
    <div className="mx-auto max-w-[40rem]">
      <StudioLibrary {...args} />
    </div>
  ),
};
