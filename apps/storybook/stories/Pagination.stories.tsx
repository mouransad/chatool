import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { expect, userEvent, within } from "storybook/test";
import Pagination, { type PaginationProps } from "@chatool/ui/pagination";

const defaults = {
  page: 7,
  pageCount: 24,
  layout: "responsive",
  variant: "connected",
  size: "s",
  onPageChange: () => {},
} satisfies PaginationProps;

const meta = {
  title: "UI/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: defaults,
  argTypes: {
    layout: {
      control: "inline-radio",
      options: ["responsive", "numbered", "compact"],
    },
    variant: { control: "inline-radio", options: ["connected", "standard"] },
    size: { control: "inline-radio", options: ["xs", "s", "m"] },
    boundaryCount: { control: { type: "number", min: 1, max: 5 } },
    siblingCount: { control: { type: "number", min: 0, max: 5 } },
    onPageChange: { control: false },
    getPageHref: { control: false },
    renderLink: { control: false },
    messages: { control: false },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function PagePicker(args) {
    const [, updateArgs] = useArgs();
    return (
      <div className="max-w-3xl gap-4 mx-auto grid">
        <p role="status" className="text-body-medium text-on-surface-variant">
          Showing page {Math.min(args.page, args.pageCount ?? Infinity)}
        </p>
        <Pagination
          {...args}
          getPageHref={undefined}
          renderLink={undefined}
          onPageChange={(page) => updateArgs({ page })}
        />
      </div>
    );
  },
};

export const StylesAndSizes: Story = {
  render: () => (
    <div className="gap-4 grid">
      <Pagination
        {...defaults}
        layout="numbered"
        size="xs"
        aria-label="Extra-small connected"
      />
      <Pagination
        {...defaults}
        layout="numbered"
        size="s"
        aria-label="Small connected"
      />
      <Pagination
        {...defaults}
        layout="numbered"
        size="m"
        aria-label="Medium connected"
      />
      <Pagination
        {...defaults}
        layout="numbered"
        variant="standard"
        aria-label="Standard"
      />
    </div>
  ),
};

export const AdaptiveAndRtl: Story = {
  render: () => (
    <div className="gap-6 grid">
      <div className="max-w-2xl">
        <Pagination {...defaults} aria-label="Wide search results" />
      </div>
      <div className="max-w-xs">
        <Pagination
          {...defaults}
          lang="fa"
          dir="rtl"
          locale="fa"
          messages={{
            navigation: "صفحه‌بندی نتایج",
            previous: "صفحهٔ قبلی",
            next: "صفحهٔ بعدی",
            page: (page) => `صفحهٔ ${page}`,
            summary: (page, count) =>
              count ? `صفحهٔ ${page} از ${count}` : `صفحهٔ ${page}`,
          }}
        />
      </div>
    </div>
  ),
};

export const UrlNavigation: Story = {
  render: () => (
    <Pagination
      page={7}
      pageCount={24}
      layout="numbered"
      aria-label="Article archive pages"
      getPageHref={(page) => `?category=design&page=${page}`}
      renderLink={(linkProps) => <a {...linkProps} data-router-link="" />}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Page 7" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(
      canvas.getByRole("link", { name: "Next page" }),
    ).toHaveAttribute("href", "?category=design&page=8");
    await expect(
      canvas.getByRole("link", { name: "Previous page" }),
    ).toHaveAttribute("rel", "prev");
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const UnknownTotal: Story = {
  render: function ActivityPages() {
    const [page, setPage] = useState(1);
    return (
      <Pagination
        aria-label="Activity pages"
        page={page}
        hasNextPage={page < 3}
        onPageChange={setPage}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole("button", { name: "Next page" });
    const previous = canvas.getByRole("button", { name: "Previous page" });
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    next.focus();
    await userEvent.keyboard("{Enter} ");
    await expect(canvas.getByText("Page 3")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText("Page 3")).toBeInTheDocument();
    await userEvent.click(previous);
    await expect(canvas.getByText("Page 2")).toBeInTheDocument();
  },
};

export const States: Story = {
  render: () => (
    <div className="gap-4 grid">
      <Pagination
        {...defaults}
        page={1}
        layout="numbered"
        aria-label="First page"
      />
      <Pagination
        {...defaults}
        page={defaults.pageCount}
        layout="numbered"
        aria-label="Last page"
      />
      <Pagination
        {...defaults}
        layout="numbered"
        aria-label="Loading pages"
        loading
      />
      <Pagination
        {...defaults}
        layout="numbered"
        aria-label="Unavailable pages"
        disabled
      />
      <Pagination
        {...defaults}
        page={1}
        pageCount={1}
        layout="compact"
        aria-label="Single page"
        showOnSinglePage
      />
    </div>
  ),
};
