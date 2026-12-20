import { AnimatedMedia } from "@/components/AnimatedMedia";
import { Picture } from "@/components/Picture";
import { VIDEO_FORMATS, getMedia, mediaUrl, videoUrl } from "@/content/media";

type MediaProps = {
  media: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Shows any media key at its full shape: animations play as looping videos, everything else as a picture
export function Media({ media, alt, sizes, className, priority }: MediaProps) {
  const info = getMedia(media);
  if (info.type !== "video") {
    return (
      <Picture
        media={media}
        alt={alt}
        sizes={sizes}
        className={className}
        priority={priority}
      />
    );
  }
  // The poster is the middle generated width, sharp enough for cards and articles
  const posterWidth = info.widths[Math.floor(info.widths.length / 2)];
  return (
    <AnimatedMedia
      sources={VIDEO_FORMATS.map((format) => ({
        src: videoUrl(media, format),
        type: `video/${format}`,
      }))}
      poster={mediaUrl(media, `-${posterWidth}.webp`)}
      alt={alt}
      width={info.width}
      height={info.height}
      className={className}
    />
  );
}
