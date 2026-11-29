import Image from "next/image";
import ImageList, {
  ImageListItem,
  type ImageListProps,
} from "@chatool/ui/image-list";
import { photos } from "../../../demo-assets/image-list/photos";

const galleries = [
  {
    variant: "quilted",
    title: "Featured landscapes",
    captionPlacement: "overlay",
  },
  { variant: "standard", title: "Travel index" },
  { variant: "woven", title: "A change of pace", captionPlacement: "overlay" },
  { variant: "masonry", title: "Original framing" },
] as const satisfies readonly ({ title: string } & Pick<
  ImageListProps,
  "variant" | "captionPlacement"
>)[];

const tileSizes =
  "(min-width: 48rem) 210px, (min-width: 39.25rem) 33vw, (min-width: 25.25rem) 50vw, 100vw";

const quiltedSizes: Partial<Record<number, string>> = {
  1: "(min-width: 48rem) 155px, (min-width: 39.25rem) 25vw, (min-width: 25.25rem) 50vw, 100vw",
  2: "(min-width: 48rem) 325px, (min-width: 39.25rem) 50vw, 100vw",
  4: "(min-width: 48rem) 654px, 100vw",
};

export function ImageListDemo() {
  return (
    <div className="min-w-0 gap-9 grid w-full">
      {galleries.map(({ title, variant, ...options }) => {
        const isQuilted = variant === "quilted";

        return (
          <div key={variant} className="min-w-0 gap-3 grid">
            <h3 id={`image-list-${variant}`} className="text-title-large">
              {title}
            </h3>
            <ImageList
              {...options}
              aria-labelledby={`image-list-${variant}`}
              variant={variant}
              shape={isQuilted ? "extra-large" : "large"}
              columns={isQuilted ? { medium: 4 } : { expanded: 3 }}
              gap={12}
            >
              {photos.map(({ source, title, alt, columnSpan, rowSpan }) => {
                const image = (
                  <Image
                    src={source}
                    alt={isQuilted ? "" : alt}
                    sizes={
                      isQuilted ? quiltedSizes[columnSpan ?? 1] : tileSizes
                    }
                  />
                );

                return (
                  <ImageListItem
                    key={title}
                    caption={title}
                    columnSpan={columnSpan}
                    rowSpan={rowSpan}
                    mediaAsChild={isQuilted}
                  >
                    {isQuilted ? (
                      <a href={source.src} aria-label={`Open ${title}`}>
                        {image}
                      </a>
                    ) : (
                      image
                    )}
                  </ImageListItem>
                );
              })}
            </ImageList>
          </div>
        );
      })}
    </div>
  );
}
