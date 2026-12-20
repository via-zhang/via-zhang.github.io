// Text with Markdown-style links, like "Data from [NOAA](https://noaa.gov)"
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export type TextPart = { text: string; url?: string };

// Splits text into plain parts and link parts, in order
export function splitLinks(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1], url: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

// The text without link markup, for search and page descriptions
export function stripLinks(text: string) {
  return text.replace(LINK, "$1");
}
