import { z } from "zod";
import manifest from "./media.json";

// Files made by `npm run images`, keyed by their path in media-originals/ without the extension

type ImageInfo = {
  type: "image" | "video";
  width: number;
  height: number;
  widths: number[];
};
type SvgInfo = {
  type: "svg";
  width: number;
  height: number;
  extension: string;
};
export type MediaInfo = ImageInfo | SvgInfo;

const media = manifest as Record<string, MediaInfo>;

export const IMAGE_FORMATS = ["avif", "webp"] as const;
export const VIDEO_FORMATS = ["webm", "mp4"] as const;

// A media key that must exist in the manifest
export const mediaKeySchema = z.string().refine((key) => key in media, {
  error: (issue) =>
    `No media file "${issue.input}". Add it to media-originals/ and run npm run images.`,
});

export function getMedia(key: string): MediaInfo {
  return media[key];
}

// Public URL of one generated file
export function mediaUrl(key: string, suffix: string): string {
  return `/images/${key}${suffix}`;
}

// srcset value for one image format, listing every generated width
export function srcSet(
  key: string,
  format: (typeof IMAGE_FORMATS)[number],
): string {
  const info = getMedia(key);
  if (info.type === "svg") return mediaUrl(key, info.extension);
  return info.widths
    .map((w) => `${mediaUrl(key, `-${w}.${format}`)} ${w}w`)
    .join(", ");
}

// URL of the largest WebP, for places that take a single image (such as social previews)
export function largestImageUrl(key: string): string {
  const info = getMedia(key);
  if (info.type === "svg") return mediaUrl(key, info.extension);
  return mediaUrl(key, `-${info.widths.at(-1)}.webp`);
}

// URL of the video file for an animation, in one format
export function videoUrl(
  key: string,
  format: (typeof VIDEO_FORMATS)[number],
): string {
  return mediaUrl(key, `.${format}`);
}
