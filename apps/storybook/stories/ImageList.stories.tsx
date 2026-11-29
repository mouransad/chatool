import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import DownloadRounded from "@chatool/icons/DownloadRounded";
import IconButton from "@chatool/ui/icon-button";
import ImageList, {
  ImageListItem,
  type ImageListProps,
} from "@chatool/ui/image-list";
import { photos } from "../../demo-assets/image-list/photos";

const meta = {
  title: "UI/Image List",
  component: ImageList,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { variant: "standard", shape: "large", "aria-label": "Field notes" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["standard", "quilted", "woven", "masonry"],
    },
    shape: {
      control: "select",
      options: ["square", "small", "medium", "large", "extra-large"],
    },
    captionPlacement: {
      control: "inline-radio",
      options: ["below", "overlay"],
    },
    columns: { control: "object" },
    gap: { control: "text" },
    aspectRatio: { control: "text" },
    children: { control: false },
    containerClassName: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-4xl mx-auto w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <ImageList {...args}>
      {photos.map(
        ({ source, title, alt, width, height, columnSpan, rowSpan }) => (
          <ImageListItem
            key={title}
            caption={title}
            columnSpan={columnSpan}
            rowSpan={rowSpan}
          >
            <img src={source} alt={alt} width={width} height={height} />
          </ImageListItem>
        ),
      )}
    </ImageList>
  ),
} satisfies Meta<ImageListProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Standard: Story = {
  args: { columns: { expanded: 3 }, aspectRatio: "4 / 3", gap: 12 },
};

export const Quilted: Story = {
  args: { variant: "quilted", shape: "extra-large", gap: 8 },
};

export const Woven: Story = {
  args: {
    variant: "woven",
    columns: { expanded: 3 },
    captionPlacement: "overlay",
  },
};

export const Masonry: Story = {
  args: { variant: "masonry", columns: { expanded: 3 }, gap: 12 },
};

export const LinksAndActions: Story = {
  args: { captionPlacement: "overlay", columns: { medium: 2, expanded: 2 } },
  render: (args) => (
    <ImageList {...args}>
      {photos.slice(0, 2).map(({ source, title, width, height }) => (
        <ImageListItem
          key={title}
          mediaAsChild
          caption={title}
          actions={
            <IconButton asChild variant="tonal" size="s">
              <a href={source} download aria-label={`Download ${title}`}>
                <DownloadRounded aria-hidden="true" />
              </a>
            </IconButton>
          }
        >
          <a href={source} aria-label={`Open ${title}`}>
            <img src={source} alt="" width={width} height={height} />
          </a>
        </ImageListItem>
      ))}
    </ImageList>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("list", { name: "Field notes" });
    await expect(within(list).getAllByRole("listitem")).toHaveLength(2);

    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: "Open Sandstone at dawn" }),
    ).toHaveFocus();
    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: "Download Sandstone at dawn" }),
    ).toHaveFocus();
    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: "Open Aegean blue" }),
    ).toHaveFocus();
  },
};

export const NarrowAndRightToLeft: Story = {
  args: { variant: "quilted", columns: { base: 1, compact: 2 } },
  render: (args) => (
    <div className="max-w-[20rem]" dir="rtl" lang="fa">
      <ImageList {...args} aria-label="عکس‌های سفر">
        <ImageListItem caption="دره در سپیده‌دم" columnSpan={2}>
          <img src={photos[0]!.source} alt="صخره‌های سرخ و آسمان صورتی" />
        </ImageListItem>
        <ImageListItem caption="ساحل آبی">
          <img src={photos[1]!.source} alt="طاق سفید رو به دریای آبی" />
        </ImageListItem>
        <ImageListItem caption="مسیر جنگلی">
          <img src={photos[2]!.source} alt="راه باریک میان درختان مه‌آلود" />
        </ImageListItem>
      </ImageList>
    </div>
  ),
};
