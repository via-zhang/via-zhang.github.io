import { IMAGE_FORMATS, getMedia, mediaUrl, srcSet } from "@/content/media";

type PictureProps = {
  // Media key from media.json, such as "projects/app_bird_art_atlas"
  media: string;
  alt: string;
  // How wide the image shows on screen, so the browser picks the right file
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Responsive image: AVIF where supported, then WebP, at the width the layout needs
export function Picture({
  media,
  alt,
  sizes,
  className,
  priority = false,
}: PictureProps) {
  const info = getMedia(media);

  if (info.type === "svg") {
    return (
      <img
        src={mediaUrl(media, info.extension)}
        alt={alt}
        width={info.width}
        height={info.height}
        className={className}
      />
    );
  }

  return (
    <picture>
      {IMAGE_FORMATS.map((format) => (
        <source
          key={format}
          type={`image/${format}`}
          srcSet={srcSet(media, format)}
          sizes={sizes}
        />
      ))}
      <img
        src={mediaUrl(media, `-${info.widths[0]}.webp`)}
        alt={alt}
        width={info.width}
        height={info.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
