import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { mediaKeySchema } from "./media";

const CONTENT_DIR = path.join(process.cwd(), "src/content");

// Markdown images: ![alt](media-key)
const IMAGE_PATTERN = /!\[[^\]]*\]\(([^)\s]+)\)/g;

export type MdxEntry<T extends z.ZodType> = z.output<T> & {
  slug: string;
  body: string;
};

// Reads and validates every MDX file in a content folder, including the images each one uses
export function readMdxFolder<T extends z.ZodObject>(
  folder: string,
  schema: T,
): MdxEntry<T>[] {
  const dir = path.join(CONTENT_DIR, folder);
  return readdirSync(dir)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const { data, content } = matter(
        readFileSync(path.join(dir, fileName), "utf8"),
      );
      const result = schema.safeParse(data);
      if (!result.success) {
        throw new Error(
          `${folder}/${fileName}: ${z.prettifyError(result.error)}`,
        );
      }
      for (const [, key] of content.matchAll(IMAGE_PATTERN)) {
        const image = mediaKeySchema.safeParse(key);
        if (!image.success) {
          throw new Error(
            `${folder}/${fileName}: ${z.prettifyError(image.error)}`,
          );
        }
      }
      return {
        ...result.data,
        slug: path.basename(fileName, ".mdx"),
        body: content,
      };
    });
}
