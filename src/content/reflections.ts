import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { mediaKeySchema } from "./media";
import { reflectionSchema } from "./schema";

const REFLECTIONS_DIR = path.join(process.cwd(), "src/content/reflections");

// Markdown images: ![alt](media-key)
const IMAGE_PATTERN = /!\[[^\]]*\]\(([^)\s]+)\)/g;

export type ReflectionEntry = z.infer<typeof reflectionSchema> & {
  slug: string;
  body: string;
};

// Reads and validates one MDX file, including every image it uses
function readReflection(fileName: string): ReflectionEntry {
  const slug = path.basename(fileName, ".mdx");
  const { data, content } = matter(
    readFileSync(path.join(REFLECTIONS_DIR, fileName), "utf8"),
  );
  const result = reflectionSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Reflection "${slug}": ${z.prettifyError(result.error)}`);
  }
  for (const [, key] of content.matchAll(IMAGE_PATTERN)) {
    const image = mediaKeySchema.safeParse(key);
    if (!image.success) {
      throw new Error(`Reflection "${slug}": ${z.prettifyError(image.error)}`);
    }
  }
  return { ...result.data, slug, body: content };
}

// All reflections, newest first
export const reflections: ReflectionEntry[] = readdirSync(REFLECTIONS_DIR)
  .filter((fileName) => fileName.endsWith(".mdx"))
  .map(readReflection)
  .sort((a, b) => b.date.localeCompare(a.date));
