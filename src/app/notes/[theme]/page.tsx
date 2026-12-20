import { Redirect, redirectMetadata } from "@/components/Redirect";
import { maps } from "@/content";
import { slugify } from "@/lib/format";

export const metadata = redirectMetadata;
export const dynamicParams = false;

// The old site grouped maps into one page per theme
export function generateStaticParams() {
  const themes = new Set(maps.flatMap((map) => map.themes));
  return [...themes].map((theme) => ({ theme: slugify(theme) }));
}

export default function NoteThemeRedirect() {
  return <Redirect to="/maps/" />;
}
