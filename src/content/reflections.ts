import { type MdxEntry, readMdxFolder } from "./mdx";
import { reflectionSchema } from "./schema";

export type ReflectionEntry = MdxEntry<typeof reflectionSchema>;

// All reflections, newest first
export const reflections: ReflectionEntry[] = readMdxFolder(
  "reflections",
  reflectionSchema,
).sort((a, b) => b.date.localeCompare(a.date));
