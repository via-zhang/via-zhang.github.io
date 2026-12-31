import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { Media } from "@/components/Media";
import styles from "@/components/prose.module.css";
import { TagList, TabLink } from "@/components/ui";
import { formatDay } from "@/lib/format";

const IMAGE_SIZES = "(min-width: 48rem) 45rem, 100vw";

// Markdown images hold media keys, shown as responsive pictures or animations
const components: MDXComponents = {
  img: ({ src, alt }) => (
    <Media media={String(src)} alt={alt ?? ""} sizes={IMAGE_SIZES} />
  ),
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};

type ArticleProps = {
  title: string;
  date?: string;
  description: string;
  // Image shown above the content
  hero?: { media: string; alt: string };
  tags: string[];
  // MDX source
  body: string;
  // Link above the title to the list this article belongs to
  back: { label: string; href: string };
};

// A full-page article: header, optional hero image and MDX content
export async function Article({
  title,
  date,
  description,
  hero,
  tags,
  body,
  back,
}: ArticleProps) {
  const { default: Content } = await evaluate(body, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <TabLink
        href={back.href}
        className="text-sm font-semibold text-ink-muted hover:text-ink"
      >
        <span aria-hidden="true">← </span>
        {back.label}
      </TabLink>
      <header className="mt-6 mb-10">
        {date && (
          <p className="label">
            <time dateTime={date}>{formatDay(date)}</time>
          </p>
        )}
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-xl text-ink-muted">{description}</p>
        <div className="mt-4">
          <TagList items={tags} label="Tags" />
        </div>
      </header>
      {hero && (
        <div className="mb-10">
          <Media
            {...hero}
            sizes={IMAGE_SIZES}
            priority
            className="h-auto w-full rounded-(--radius-card) border border-line"
          />
        </div>
      )}
      <div className={styles.prose}>
        <Content components={components} />
      </div>
    </article>
  );
}
