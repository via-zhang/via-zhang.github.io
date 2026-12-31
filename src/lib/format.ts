// Dates in the data are YYYY-MM, YYYY-season or YYYY, shown in words ("March 2026", "Fall 2026")

const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: string): string {
  const [year, part] = date.split("-");
  if (!part) return year;
  const month = Number(part);
  // A season is a word, shown capitalized
  if (!month) return `${part[0].toUpperCase()}${part.slice(1)} ${year}`;
  return monthFormat.format(Date.UTC(Number(year), month - 1));
}

// A full date (YYYY-MM-DD), as in "December 12, 2025"
export function formatDay(date: string): string {
  return dayFormat.format(new Date(`${date}T00:00:00Z`));
}

// "September 2025 – Present", or a single date when start and end match
export function formatRange(start?: string, end?: string, ongoing = false) {
  if (!start) return "";
  const last = end ? formatDate(end) : ongoing ? "Present" : "";
  if (!last || last === formatDate(start)) return formatDate(start);
  return `${formatDate(start)} – ${last}`;
}

export const currencyFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// Lowercase words joined by hyphens, for ids and anchors ("Travel Awards" -> "travel-awards")
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
