import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import DownloadOutlined from "@chatool/icons/DownloadOutlined";
import ScheduleOutlined from "@chatool/icons/ScheduleOutlined";
import SendOutlined from "@chatool/icons/SendOutlined";
import Button from "@chatool/ui/button";
import {
  MenuDivider,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
} from "@chatool/ui/menu";
import SplitButton, { type SplitButtonProps } from "@chatool/ui/split-button";

const exportOptions = (
  <>
    <MenuItem>Export as CSV</MenuItem>
    <MenuItem>Export as JSON</MenuItem>
    <MenuDivider />
    <MenuSub>
      <MenuSubTrigger>Export image</MenuSubTrigger>
      <MenuSubContent>
        <MenuItem>PNG</MenuItem>
        <MenuItem disabled>SVG</MenuItem>
      </MenuSubContent>
    </MenuSub>
  </>
);

const variants = ["elevated", "filled", "tonal", "outlined"] as const;
const sizes = ["xs", "s", "m", "l", "xl"] as const;

const meta = {
  title: "UI/Split Button",
  component: SplitButton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    children: "Export PDF",
    menuLabel: "More export formats",
    menu: exportOptions,
    startIcon: <DownloadOutlined />,
    variant: "filled",
    size: "s",
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    defaultOpen: { control: false },
    menu: { control: false },
    startIcon: { control: false },
  },
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ColorStyles: Story = {
  render: (args) => (
    <div className="gap-4 flex flex-wrap items-center">
      {variants.map((variant) => (
        <SplitButton key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="gap-3 grid justify-items-start">
      {sizes.map((size) => (
        <SplitButton key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

export const DisabledAndLoading: Story = {
  render: (args) => (
    <div className="gap-4 flex flex-wrap items-center">
      <SplitButton {...args} disabled />
      <SplitButton {...args} actionProps={{ disabled: true }} />
      <SplitButton {...args} triggerProps={{ disabled: true }} />
      <SplitButton {...args} loading>
        Exporting PDF
      </SplitButton>
    </div>
  ),
};

/** The primary button and menu trigger are separate tab stops and form controls. */
export const KeyboardAndForm: Story = {
  render: function Render(args) {
    const [result, setResult] = useState("Ready");

    return (
      <form
        className="gap-4 grid justify-items-start"
        onSubmit={(event) => {
          event.preventDefault();
          setResult("Form submitted");
        }}
      >
        <input aria-label="Message" className="p-2 rounded-md border" />
        <SplitButton
          {...args}
          actionProps={{ type: "submit" }}
          menuLabel="More sending options"
          startIcon={<SendOutlined />}
          menu={
            <>
              <MenuItem onSelect={() => setResult("Draft saved")}>
                Save draft
              </MenuItem>
              <MenuItem
                leadingIcon={<ScheduleOutlined />}
                onSelect={() => setResult("Message scheduled")}
              >
                Schedule send
              </MenuItem>
            </>
          }
        >
          Send
        </SplitButton>
        <Button variant="text" onClick={() => setResult("Ready")}>
          Reset status
        </Button>
        <output className="text-body-small">{result}</output>
      </form>
    );
  },
};

const ControlledExample = (args: SplitButtonProps) => {
  const [format, setFormat] = useState("PDF");
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");

  return (
    <div className="gap-3 grid justify-items-start">
      <SplitButton
        {...args}
        open={open}
        onOpenChange={setOpen}
        actionProps={{ onClick: () => setResult(`Exported as ${format}`) }}
        menuProps={{ variant: "vibrant" }}
        menu={
          <MenuRadioGroup value={format} onValueChange={setFormat}>
            {["PDF", "CSV", "JSON"].map((option) => (
              <MenuRadioItem key={option} value={option}>
                {option}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        }
      >
        Export {format}
      </SplitButton>
      <output className="text-body-small">{result}</output>
    </div>
  );
};

/** The caller can make an alternative the default action. */
export const Controlled: Story = {
  render: (args) => <ControlledExample {...args} />,
};

export const IconOnly: Story = {
  args: {
    children: null,
    actionProps: { "aria-label": "Export PDF" },
    size: "xs",
  },
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" lang="fa">
      <SplitButton
        {...args}
        menuLabel="فرمت‌های دیگر برای خروجی"
        menu={
          <>
            <MenuItem>خروجی CSV</MenuItem>
            <MenuItem>خروجی JSON</MenuItem>
          </>
        }
      >
        خروجی PDF
      </SplitButton>
    </div>
  ),
};
