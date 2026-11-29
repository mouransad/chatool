import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import DownloadRounded from "@chatool/icons/DownloadRounded";
import InfoRounded from "@chatool/icons/InfoRounded";
import LockRounded from "@chatool/icons/LockRounded";
import MailRounded from "@chatool/icons/MailRounded";
import NotificationsRounded from "@chatool/icons/NotificationsRounded";
import Accordion, {
  AccordionItem,
  type AccordionProps,
} from "@chatool/ui/accordion";
import Button from "@chatool/ui/button";
import IconButton from "@chatool/ui/icon-button";

const items = [
  {
    value: "updates",
    label: "Product updates",
    supportingText: "Release notes and announcements",
    leading: <NotificationsRounded />,
    children:
      "Choose which product announcements appear in your activity feed.",
  },
  {
    value: "email",
    label: "Email digests",
    supportingText: "A summary of the activity you missed",
    leading: <MailRounded />,
    children:
      "Choose a weekly or monthly email summary from your account settings.",
  },
  {
    value: "security",
    label: "Security alerts",
    supportingText: "Managed by your workspace administrator",
    leading: <LockRounded />,
    children: "Your administrator decides which security alerts are required.",
    disabled: true,
  },
];

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: { variant: "segmented", headingLevel: 3 },
  argTypes: {
    variant: { control: "inline-radio", options: ["segmented", "standard"] },
    type: { control: "inline-radio", options: ["multiple", "single"] },
    headingLevel: { control: "select", options: [1, 2, 3, 4, 5, 6] },
    collapsible: { control: "boolean", if: { arg: "type", eq: "single" } },
    asChild: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="p-2 w-[min(30rem,85vw)] rounded-xl bg-surface-container-low">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<
  Pick<AccordionProps, "type" | "variant" | "headingLevel" | "collapsible">
>;

export const Playground: Story = {
  render: (args) => {
    const { type, collapsible, ...visualProps } = args;
    const children = items.map((item) => (
      <AccordionItem key={item.value} {...item} />
    ));
    return type === "single" ? (
      <Accordion
        key="single"
        type="single"
        collapsible={collapsible}
        defaultValue="updates"
        {...visualProps}
      >
        {children}
      </Accordion>
    ) : (
      <Accordion key="multiple" defaultValue={["updates"]} {...visualProps}>
        {children}
      </Accordion>
    );
  },
};

export const Standard: Story = {
  args: { variant: "standard" },
  render: Playground.render,
};

export const SingleRequired: Story = {
  render: () => (
    <Accordion type="single" collapsible={false} defaultValue="updates">
      {items.map((item) => (
        <AccordionItem key={item.value} {...item} />
      ))}
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const updates = canvas.getByRole("button", { name: "Product updates" });
    const email = canvas.getByRole("button", { name: "Email digests" });

    await expect(updates).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(updates);
    await expect(updates).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(email);
    await expect(updates).toHaveAttribute("aria-expanded", "false");
    await expect(email).toHaveAttribute("aria-disabled", "true");
    await expect(
      canvas.getByRole("button", { name: "Security alerts" }),
    ).toBeDisabled();
  },
};

const ControlledExample = () => {
  const [value, setValue] = useState<string | null>("delivery");

  return (
    <Accordion asChild type="single" value={value} onValueChange={setValue}>
      <section aria-label="Order preferences">
        <AccordionItem
          value="delivery"
          label="Delivery options"
          supportingText="Choose where to receive your order"
          region
        >
          <Button variant="tonal" onClick={() => setValue(null)}>
            Close delivery options
          </Button>
        </AccordionItem>
        <AccordionItem
          value="receipt"
          label="Order receipt"
          indicator={<DownloadRounded />}
          trailingAction={
            <IconButton
              aria-label="Receipt information"
              title="Your receipt becomes available after payment"
            >
              <InfoRounded />
            </IconButton>
          }
        >
          You can download the receipt once payment is complete.
        </AccordionItem>
      </section>
    </Accordion>
  );
};

export const Controlled: Story = {
  render: () => <ControlledExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Delivery options" });
    const region = canvas.getByRole("region", { name: "Delivery options" });
    await expect(trigger).toHaveAttribute("aria-controls", region.id);
    await expect(trigger).toHaveAccessibleDescription(
      "Choose where to receive your order",
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Close delivery options" }),
    );
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(region).toHaveAttribute("inert");
    await userEvent.click(
      canvas.getByRole("button", { name: "Receipt information" }),
    );
    await expect(
      canvas.getByRole("button", { name: "Order receipt" }),
    ).toHaveAttribute("aria-expanded", "false");
  },
};

export const KeyboardAndForms: Story = {
  render: () => (
    <form
      aria-label="Contact preferences"
      onSubmit={(event) => event.preventDefault()}
    >
      <Accordion>
        <AccordionItem value="address" label="Contact address" lazy>
          <label className="gap-2 pb-1 grid">
            Email address
            <input
              type="email"
              className="px-2 py-1 rounded-sm border border-outline"
            />
          </label>
        </AccordionItem>
        <AccordionItem value="summary" label="Activity summary">
          Summaries include only the projects you follow.
        </AccordionItem>
      </Accordion>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const address = canvas.getByRole("button", { name: "Contact address" });
    const summary = canvas.getByRole("button", { name: "Activity summary" });
    await expect(canvas.queryByLabelText("Email address")).toBeNull();
    await userEvent.tab();
    await expect(address).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();

    const email = canvas.getByRole("textbox", { name: "Email address" });
    await expect(email).toHaveFocus();
    await userEvent.type(email, "reader@example.com");
    await userEvent.tab();
    await expect(summary).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(address).toHaveAttribute("aria-expanded", "true");
    await expect(summary).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(address);
    await expect(email.closest("[inert]")).not.toBeNull();
    await userEvent.click(address);
    await expect(email).toHaveValue("reader@example.com");
  },
};

export const NestedAndRTL: Story = {
  render: () => (
    <Accordion dir="rtl" lang="fa" defaultValue={["account"]} headingLevel={2}>
      <AccordionItem
        value="account"
        label="حساب کاربری"
        supportingText="تنظیمات حساب و حریم خصوصی"
        region
      >
        <Accordion variant="standard" headingLevel={3}>
          <AccordionItem value="account" label="زبان نمایش">
            زبان رابط کاربری را انتخاب کنید.
          </AccordionItem>
          <AccordionItem value="alerts" label="اعلان‌ها">
            اعلان‌های مربوط به حساب کاربری را مدیریت کنید.
          </AccordionItem>
        </Accordion>
      </AccordionItem>
      <AccordionItem value="help" label="راهنما">
        برای اطلاعات بیشتر به مرکز پشتیبانی مراجعه کنید.
      </AccordionItem>
    </Accordion>
  ),
};
