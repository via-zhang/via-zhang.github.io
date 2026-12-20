import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { splitLinks } from "@/lib/inlineLinks";

type SectionProps = {
  id: string;
  title: string;
  // Small label above the title
  eyebrow?: string;
  intro?: ReactNode;
  // Link to the full page, shown beside the title
  more?: { label: string; href: string };
  // The content renders the heading itself, beside its search box
  headingInContent?: boolean;
  children: ReactNode;
};

type SectionHeadingProps = Pick<
  SectionProps,
  "id" | "title" | "eyebrow" | "intro"
>;

// A section's title, with an optional label above it and intro below it
export function SectionHeading({
  id,
  title,
  eyebrow,
  intro,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="mb-2 label">{eyebrow}</p>}
      <h2
        id={`${id}-title`}
        className="text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {intro && <div className="mt-3 text-ink-muted">{intro}</div>}
    </div>
  );
}

// A home page section: anchor, heading and content within the page width
export function Section({
  id,
  title,
  eyebrow,
  intro,
  more,
  headingInContent = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-b border-line py-16 sm:py-20"
    >
      <div className="mx-auto max-w-(--container-page) px-4 sm:px-6">
        {!headingInContent && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              id={id}
              title={title}
              eyebrow={eyebrow}
              intro={intro}
            />
            {more && <MoreLink href={more.href}>{more.label}</MoreLink>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function MoreLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <TabLink
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 text-sm font-semibold transition-colors hover:border-ink"
    >
      {children}
      <span aria-hidden="true">→</span>
    </TabLink>
  );
}

// A small rounded label for tags and tools
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted ring-1 ring-line">
      {children}
    </span>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

// Whether a link leaves this site
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

// Text whose [text](url) parts become links that open in a new tab
export function LinkedText({ text }: { text: string }) {
  return splitLinks(text).map((part, index) =>
    part.url ? (
      <TabLink
        key={index}
        href={part.url}
        className="font-medium text-ink underline underline-offset-2"
      >
        {part.text}
      </TabLink>
    ) : (
      part.text
    ),
  );
}

// Link that opens in a new tab, so visitors keep their place on this site
export function TabLink({
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "target">) {
  return (
    <Link {...props} target="_blank">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </Link>
  );
}
