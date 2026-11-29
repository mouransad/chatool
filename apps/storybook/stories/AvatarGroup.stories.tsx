import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import Avatar, { type AvatarColor } from "@chatool/ui/avatar";
import AvatarGroup from "@chatool/ui/avatar-group";
import Dialog, {
  DialogAction,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogHeadline,
  DialogSupportingText,
  DialogTrigger,
} from "@chatool/ui/dialog";

import portrait from "../../demo-assets/avatar-portrait.webp";

const members = [
  { name: "Mina Farzan", color: "primary", src: portrait },
  { name: "Alex Kim", color: "secondary" },
  { name: "Renée Okafor", color: "tertiary" },
  { name: "Jon Bell", color: "neutral" },
  { name: "Nora Park", color: "primary" },
  { name: "Leila Amiri", color: "tertiary" },
] satisfies { name: string; color: AvatarColor; src?: string }[];

const meta = {
  title: "UI/Avatar Group",
  component: AvatarGroup,
  tags: ["autodocs"],
  args: { "aria-label": "Project collaborators", maxVisible: 4 },
  argTypes: {
    size: { control: "inline-radio", options: ["xs", "s", "m", "l", "xl"] },
    shape: {
      control: "inline-radio",
      options: ["round", "square", "cookie", "sunny"],
    },
    layout: { control: "inline-radio", options: ["stack", "row"] },
    maxVisible: { control: { type: "number", min: 0, step: 1 } },
    total: { control: { type: "number", min: 0, step: 1 } },
    locale: { control: "text" },
    children: { control: false },
    renderOverflow: { control: false },
  },
} satisfies Meta<typeof AvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <AvatarGroup {...args}>
      {members.map((member) => (
        <Avatar key={member.name} {...member} />
      ))}
    </AvatarGroup>
  ),
};

export const OnTonalSurface: Story = {
  render: () => (
    <section className="gap-2 p-6 rounded-extra-large grid w-[min(24rem,85vw)] bg-tertiary-container text-on-tertiary-container">
      <h2 className="text-title-large">Studio team</h2>
      <p className="text-body-medium">People with access to this project</p>
      <div className="mt-2">
        <AvatarGroup
          aria-label="Studio team members"
          shape="cookie"
          size="l"
          maxVisible={3}
          className="[--md-comp-avatar-group-separator-color:var(--md-sys-color-tertiary-container)]"
        >
          {members.map((member) => (
            <Avatar key={member.name} {...member} />
          ))}
        </AvatarGroup>
      </div>
    </section>
  ),
};

export const OverflowDialog: Story = {
  render: () => (
    <Dialog>
      <AvatarGroup
        size="s"
        aria-label="Project collaborators"
        maxVisible={3}
        renderOverflow={({ label, visual, triggerClassName }) => (
          <DialogTrigger asChild>
            <button
              type="button"
              className={triggerClassName}
              aria-label={label}
            >
              {visual}
            </button>
          </DialogTrigger>
        )}
      >
        {members.map((member) => (
          <Avatar key={member.name} {...member} />
        ))}
      </AvatarGroup>
      <DialogContent role="dialog">
        <DialogHeadline>Project collaborators</DialogHeadline>
        <DialogBody>
          <DialogSupportingText>
            Everyone with access to the project.
          </DialogSupportingText>
          <ul role="list" className="gap-3 mt-4 grid">
            {members.map((member) => (
              <li
                key={member.name}
                className="gap-3 flex items-center text-body-medium"
              >
                <Avatar {...member} decorative size="s" />
                {member.name}
              </li>
            ))}
          </ul>
        </DialogBody>
        <DialogActions>
          <DialogAction>Close</DialogAction>
        </DialogActions>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("list", { name: "Project collaborators" });
    await expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    await expect(
      within(list).queryByRole("img", { name: "Nora Park" }),
    ).not.toBeInTheDocument();
    const trigger = within(list).getByRole("button", { name: "3 more people" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const dialog = await screen.findByRole("dialog", {
      name: "Project collaborators",
    });
    await waitFor(() =>
      expect(within(dialog).getByText("Nora Park")).toBeVisible(),
    );
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Close" }),
    );
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const RightToLeftAndKnownTotal: Story = {
  render: () => (
    <AvatarGroup
      dir="rtl"
      lang="fa"
      locale="fa"
      aria-label="همکاران پروژه"
      overflowLabel="۱۶ همکار دیگر"
      overflowHref="#member-directory"
      size="s"
      total={18}
    >
      <Avatar name="مینا فرزان" src={portrait} />
      <Avatar name="آرش کاویانی" color="secondary" />
    </AvatarGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "۱۶ همکار دیگر" });
    await expect(link).toHaveTextContent("+۱۶");
    await expect(canvas.getByRole("img", { name: "مینا فرزان" })).toBeVisible();
  },
};

export const ProfileLinks: Story = {
  render: () => (
    <div className="w-40">
      <AvatarGroup
        layout="row"
        size="xs"
        maxVisible={Infinity}
        aria-label="Open a collaborator’s profile"
      >
        {members.map((member, index) => (
          <Avatar asChild key={member.name} {...member}>
            <a href={`#member-${index + 1}`} />
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  ),
};

export const SummaryOnly: Story = {
  render: () => (
    <AvatarGroup
      aria-label="Project members"
      maxVisible={0}
      total={128}
      overflowHref="#member-directory"
    />
  ),
};
