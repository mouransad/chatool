import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import Avatar, {
  type AvatarColor,
  type AvatarPresenceState,
  type AvatarShape,
  type AvatarSize,
} from "@chatool/ui/avatar";
import GroupRounded from "@chatool/icons/GroupRounded";

import portrait from "../../demo-assets/avatar-portrait.webp";

const sizes = ["xs", "s", "m", "l", "xl"] satisfies AvatarSize[];
const shapes = ["round", "square", "cookie", "sunny"] satisfies AvatarShape[];
const colors = [
  "primary",
  "secondary",
  "tertiary",
  "neutral",
] satisfies AvatarColor[];
const states = [
  "online",
  "away",
  "busy",
  "offline",
] satisfies AvatarPresenceState[];
// A malformed local image URL fails without a remote dependency.
const broken = "data:image/webp;base64,AA==";

const meta = {
  title: "UI/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Mina Farzan", src: portrait, size: "l", shape: "cookie" },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
    shape: { control: "inline-radio", options: shapes },
    color: { control: "inline-radio", options: colors },
    decorative: { control: "boolean" },
    src: { control: "text" },
    initials: { control: "text" },
    asChild: { control: false },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

const Examples = ({ children }: { children: React.ReactNode }) => (
  <div className="gap-x-6 gap-y-5 flex max-w-[36rem] flex-wrap items-end">
    {children}
  </div>
);

const Example = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <figure className="gap-2 m-0 flex flex-col items-center">
    {children}
    <figcaption className="text-label-medium text-on-surface-variant">
      {label}
    </figcaption>
  </figure>
);

export const Playground: Story = {};

export const Shapes: Story = {
  render: () => (
    <Examples>
      {shapes.map((shape) => (
        <Example key={shape} label={shape}>
          <Avatar name="Mina Farzan" src={portrait} size="xl" shape={shape} />
        </Example>
      ))}
    </Examples>
  ),
};

export const SizeAndTone: Story = {
  render: () => (
    <div className="gap-6 grid">
      <Examples>
        {sizes.map((size) => (
          <Example key={size} label={size.toUpperCase()}>
            <Avatar name="Mina Farzan" size={size} />
          </Example>
        ))}
      </Examples>
      <Examples>
        {colors.map((color) => (
          <Example key={color} label={color}>
            <Avatar
              name="Editorial team"
              size="l"
              shape="square"
              color={color}
              fallback={<GroupRounded className="size-8" />}
            />
          </Example>
        ))}
      </Examples>
    </div>
  ),
};

export const Presence: Story = {
  render: () => (
    <Examples>
      {states.map((state) => (
        <Example key={state} label={state}>
          <Avatar
            name="Mina Farzan"
            src={portrait}
            size="l"
            presence={{ state }}
          />
        </Example>
      ))}
    </Examples>
  ),
  play: async ({ canvasElement }) => {
    const avatars = within(canvasElement).getAllByRole("img", {
      name: "Mina Farzan",
    });
    await expect(avatars[0]).toHaveAccessibleDescription("Online");
    await expect(avatars[2]).toHaveAccessibleDescription("Busy");
  },
};

const ImageRecoveryExample = () => {
  const [src, setSrc] = useState(broken);

  return (
    <div className="gap-4 flex items-center">
      <Avatar name="Mina Farzan" size="l" src={src} />
      <button
        type="button"
        className="text-label-large text-primary underline"
        onClick={() => setSrc(portrait)}
      >
        Load portrait
      </button>
      <Avatar name="Guest" initials="" size="l" color="neutral" />
    </div>
  );
};

export const ImageRecovery: Story = {
  render: () => <ImageRecoveryExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const avatar = canvas.getByRole("img", { name: "Mina Farzan" });
    await waitFor(() =>
      expect(avatar.querySelector("img")).toHaveAttribute(
        "data-state",
        "error",
      ),
    );
    await expect(within(avatar).getByText("MF")).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Load portrait" }),
    );
    await waitFor(() =>
      expect(avatar.querySelector("img")).toHaveAttribute(
        "data-state",
        "loaded",
      ),
    );
    await expect(within(avatar).getByText("MF")).not.toBeVisible();
    await expect(avatar).toHaveAccessibleName("Mina Farzan");
  },
};

export const ProfileAction: Story = {
  render: () => (
    <Examples>
      <Example label="Profile link">
        <Avatar
          asChild
          name="Mina Farzan"
          src={portrait}
          size="xs"
          presence={{ state: "online" }}
        >
          <a href="#mina-profile" aria-label="Open Mina Farzan’s profile" />
        </Avatar>
      </Example>
      <Example label="Disabled button">
        <Avatar
          asChild
          name="Guest profile"
          color="neutral"
          initials=""
          size="xs"
        >
          <button type="button" disabled />
        </Avatar>
      </Example>
      <Example label="Next to visible name">
        <div className="gap-2 flex items-center">
          <Avatar decorative src={portrait} name="Mina Farzan" size="s" />
          <span className="text-body-medium">Mina Farzan</span>
        </div>
      </Example>
    </Examples>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const profile = canvas.getByRole("link", {
      name: "Open Mina Farzan’s profile",
    });
    await userEvent.tab();
    await expect(profile).toHaveFocus();
    await expect(profile).toHaveAccessibleDescription("Online");
    await expect(profile.getBoundingClientRect().width).toBeGreaterThanOrEqual(
      48,
    );
    await expect(
      canvas.getByRole("button", { name: "Guest profile" }),
    ).toBeDisabled();
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
  },
};

export const InternationalNames: Story = {
  render: () => (
    <Examples>
      <Avatar name="مینا فرزان" lang="fa" dir="rtl" size="l" />
      <Avatar
        name="王小明"
        lang="zh"
        initials="王"
        size="l"
        shape="square"
        color="secondary"
      />
      <Avatar
        name="Éloïse Müller"
        lang="fr"
        size="l"
        shape="cookie"
        color="tertiary"
      />
      <Avatar name="👩🏽‍💻" size="l" shape="sunny" color="neutral" />
    </Examples>
  ),
};
