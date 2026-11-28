import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import HomeOutlined from "@chatool/icons/HomeOutlined";
import Breadcrumbs, { type BreadcrumbsProps } from "@chatool/ui/breadcrumbs";

const defaults = {
  items: [
    { label: "Workspace", href: "#workspace" },
    { label: "Design library", href: "#design-library" },
    { label: "Foundations", href: "#foundations" },
    { label: "Color", href: "#color" },
    { label: "Schemes", href: "#schemes" },
  ],
  current: { label: "Spring palette" },
  variant: "tonal",
  size: "s",
  collapse: "responsive",
  maxItems: 4,
} satisfies BreadcrumbsProps;

const meta = {
  title: "UI/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: defaults,
  argTypes: {
    variant: { control: "inline-radio", options: ["tonal", "standard"] },
    size: { control: "inline-radio", options: ["s", "m"] },
    collapse: {
      control: "inline-radio",
      options: ["responsive", "always", "never"],
    },
    maxItems: { control: { type: "number", min: 4, step: 1 } },
    renderLink: { control: false },
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const StylesAndSizes: Story = {
  render: () => (
    <div className="gap-3 grid">
      <Breadcrumbs
        {...defaults}
        items={defaults.items.slice(0, 3)}
        aria-label="Small tonal path"
      />
      <Breadcrumbs
        {...defaults}
        items={defaults.items.slice(0, 3)}
        aria-label="Medium standard path"
        variant="standard"
        size="m"
        separator="/"
      />
    </div>
  ),
};

export const NarrowAndRtl: Story = {
  render: () => (
    <div className="gap-6 max-w-3xl grid w-full">
      <Breadcrumbs {...defaults} aria-label="Design library path" />
      <div className="max-w-80 w-full" dir="rtl" lang="fa">
        <Breadcrumbs
          aria-label="مسیر کتابخانه"
          overflowLabel="نمایش سطح‌های بیشتر"
          items={[
            { label: "خانه", href: "#home", icon: <HomeOutlined /> },
            { label: "پروژه‌ها", href: "#projects" },
            { label: "کتابخانهٔ طراحی", href: "#library" },
            { label: "رنگ‌ها", href: "#colors" },
          ]}
          current={{ label: "ترکیب بهاری ۲۰۲۶" }}
        />
      </div>
      <div className="max-w-72 w-full">
        <Breadcrumbs
          aria-label="Research folder path"
          collapse="never"
          items={[
            { label: "Workspace", href: "#workspace" },
            { label: "Navigation and wayfinding research", href: "#research" },
          ]}
          current={{ label: "InternationalizationDesignReview2026" }}
        />
      </div>
    </div>
  ),
};

export const KeyboardOverflow: Story = {
  args: {
    "aria-label": "Palette path",
    collapse: "always",
    renderLink: (props) => (
      <a
        {...props}
        data-router-link=""
        onClick={(event) => event.preventDefault()}
      />
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const nav = canvas.getByRole("navigation", { name: "Palette path" });
    const overflow = await within(nav).findByRole("button", {
      name: "Show more breadcrumb levels",
    });
    await expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent(
      "Spring palette",
    );
    await expect(
      canvas.queryByRole("link", { name: "Design library" }),
    ).not.toBeInTheDocument();

    overflow.focus();
    await userEvent.keyboard("{ArrowDown}");
    const menu = await page.findByRole("menu");
    const library = within(menu).getByRole("menuitem", {
      name: "Design library",
    });
    await expect(library).toHaveAttribute("href", "#design-library");
    await expect(library).toHaveAttribute("data-router-link");
    await waitFor(() => expect(library).toHaveFocus());
    await userEvent.keyboard("{End}");
    await waitFor(() =>
      expect(
        within(menu).getByRole("menuitem", { name: "Color" }),
      ).toHaveFocus(),
    );
    await userEvent.keyboard("{Escape}");
    await expect(overflow).toHaveFocus();
    await expect(overflow).toHaveAttribute("aria-expanded", "false");

    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(
        within(page.getByRole("menu")).getByRole("menuitem", {
          name: "Design library",
        }),
      ).toHaveFocus(),
    );
    await userEvent.keyboard("{Enter}");
    await expect(overflow).toHaveAttribute("aria-expanded", "false");
    await expect(overflow).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(
        within(page.getByRole("menu")).getByRole("menuitem", {
          name: "Design library",
        }),
      ).toHaveFocus(),
    );
    await userEvent.keyboard("{Escape}");
    await expect(overflow).toHaveFocus();
    await expect(overflow).toHaveAttribute("aria-expanded", "false");
    await expect(page.queryByRole("menu")).not.toBeInTheDocument();
  },
};
