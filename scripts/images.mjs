// Converts the full-size originals in media-originals/ into optimized files in public/images/
// and writes src/content/media.json, which records each file's size for the site to use.
//
//   Photos and graphics (png, jpg) -> AVIF and WebP at several widths
//   Animated GIFs                  -> looping MP4 and WebM, plus a still poster image
//   SVG icons                      -> copied as they are
//
// A file is only converted again when its original is newer than the output.

import { execFile } from "node:child_process";
import {
  mkdir,
  readdir,
  rm,
  stat,
  copyFile,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const SOURCE_DIR = "media-originals";
const OUTPUT_DIR = "public/images";
const MANIFEST_FILE = "src/content/media.json";

const WIDTHS = [480, 960, 1600];
const AVIF_QUALITY = 55;
const WEBP_QUALITY = 75;
const VIDEO_MAX_WIDTH = 1280;

const IMAGE_TYPES = [".png", ".jpg", ".jpeg"];
const VIDEO_TYPES = [".gif"];
const COPY_TYPES = [".svg"];

const run = promisify(execFile);

// Lists every file under a folder, as paths relative to that folder
async function listFiles(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path.relative(dir, path.join(entry.parentPath, entry.name)),
    );
}

// True when the output is missing or older than the original
async function isStale(source, output) {
  try {
    const [sourceStat, outputStat] = await Promise.all([
      stat(source),
      stat(output),
    ]);
    return sourceStat.mtimeMs > outputStat.mtimeMs;
  } catch {
    return true;
  }
}

// Widths to generate: the standard widths that fit, or the original width for small images
function widthsFor(originalWidth) {
  const fitting = WIDTHS.filter((width) => width <= originalWidth);
  return fitting.length > 0 ? fitting : [originalWidth];
}

// Writes AVIF and WebP versions of an image (or a GIF's first frame) at each width
async function convertImage(source, outputBase, written) {
  const { width, height } = await sharp(source).metadata();
  const widths = widthsFor(width);

  for (const w of widths) {
    const avif = `${outputBase}-${w}.avif`;
    const webp = `${outputBase}-${w}.webp`;
    written.add(avif).add(webp);
    if (await isStale(source, avif)) {
      await sharp(source)
        .resize(w)
        .avif({ quality: AVIF_QUALITY })
        .toFile(avif);
    }
    if (await isStale(source, webp)) {
      await sharp(source)
        .resize(w)
        .webp({ quality: WEBP_QUALITY })
        .toFile(webp);
    }
  }

  return { width, height, widths };
}

// Writes looping MP4 and WebM versions of an animated GIF
async function convertVideo(source, outputBase, written) {
  // Keep within the maximum width and use even dimensions, which the video codecs need
  const scale = `scale='trunc(min(${VIDEO_MAX_WIDTH},iw)/2)*2':-2:flags=lanczos`;
  const formats = {
    mp4: [
      "-c:v",
      "libx264",
      "-crf",
      "26",
      "-preset",
      "slow",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
    ],
    webm: ["-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1"],
  };

  for (const [extension, codecArgs] of Object.entries(formats)) {
    const output = `${outputBase}.${extension}`;
    written.add(output);
    if (await isStale(source, output)) {
      try {
        await run(ffmpegPath, [
          "-y",
          "-loglevel",
          "error",
          "-i",
          source,
          "-vf",
          scale,
          "-an",
          ...codecArgs,
          output,
        ]);
      } catch (error) {
        // Remove a partial file so the next run tries again
        await rm(output, { force: true });
        throw error;
      }
    }
  }
}

async function main() {
  const files = (await listFiles(SOURCE_DIR)).sort();
  const manifest = {};
  const written = new Set();

  for (const file of files) {
    const extension = path.extname(file).toLowerCase();
    // The key is the path without its extension, written with forward slashes
    const key = file.slice(0, -extension.length).split(path.sep).join("/");
    const source = path.join(SOURCE_DIR, file);
    const outputBase = path.join(OUTPUT_DIR, file.slice(0, -extension.length));
    await mkdir(path.dirname(outputBase), { recursive: true });

    if (IMAGE_TYPES.includes(extension)) {
      manifest[key] = {
        type: "image",
        ...(await convertImage(source, outputBase, written)),
      };
    } else if (VIDEO_TYPES.includes(extension)) {
      const poster = await convertImage(source, outputBase, written);
      await convertVideo(source, outputBase, written);
      manifest[key] = { type: "video", ...poster };
    } else if (COPY_TYPES.includes(extension)) {
      const output = `${outputBase}${extension}`;
      written.add(output);
      if (await isStale(source, output)) await copyFile(source, output);
      const { width, height } = await sharp(source).metadata();
      manifest[key] = { type: "svg", width, height, extension };
    } else {
      console.warn(`Skipped ${file}: unsupported file type`);
      continue;
    }
    console.log(`${key} (${manifest[key].type})`);
  }

  // Remove outputs whose originals no longer exist
  for (const file of await listFiles(OUTPUT_DIR)) {
    const output = path.join(OUTPUT_DIR, file);
    if (!written.has(output)) await rm(output);
  }

  await writeFile(MANIFEST_FILE, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(
    `Wrote ${Object.keys(manifest).length} entries to ${MANIFEST_FILE}`,
  );
}

await main();
