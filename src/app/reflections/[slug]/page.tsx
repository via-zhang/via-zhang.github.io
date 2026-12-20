import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { Media } from "@/components/Media";
import styles from "@/components/prose.module.css";
import { TagList, TabLink } from "@/components/ui";
import { reflections } from "@/content";
import { largestImageUrl } from "@/content/media";
import { formatDay } from "@/lib/format";

// Only the reflections that exist are built
export const dynamicParams = false;

export function generateStaticParams() {
  return reflections.map(({ slug }) => ({ slug }));
}

async function getReflection(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const reflection = reflections.find((entry) => entry.slug === slug);
  if (!reflection) notFound();
  return reflection;
}

export async function generateMetadata({
  params,
}: PageProps<"/reflections/[slug]">): Promise<Metadata> {
  const reflection = await getReflection(params);
  return {
    title: reflection.title,
    description: reflection.description,
    openGraph: { images: [largestImageUrl(reflection.hero)] },
  };
}

// Markdown images hold media keys, shown as responsive pictures or animations
const components: MDXComponents = {
  img: ({ src, alt }) => (
    <Media
      media={String(src)}
      alt={alt ?? ""}
      sizes="(min-width: 48rem) 45rem, 100vw"
    />
  ),
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};

export default async function ReflectionPage({
  params,
}: PageProps<"/reflections/[slug]">) {
  const reflection = await getReflection(params);
  const { default: Content } = await evaluate(reflection.body, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <TabLink
        href="/#reflections"
        className="text-sm font-semibold text-ink-muted hover:text-ink"
      >
        <span aria-hidden="true">← </span>All reflections
      </TabLink>
      <header className="mt-6 mb-10">
        <p className="label">
          <time dateTime={reflection.date}>{formatDay(reflection.date)}</time>
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          {reflection.title}
        </h1>
        <p className="mt-4 text-xl text-ink-muted">{reflection.description}</p>
        <div className="mt-4">
          <TagList items={reflection.tags} label="Tags" />
        </div>
      </header>
      <div className="mb-10">
        <Media
          media={reflection.hero}
          alt={reflection.heroAlt}
          sizes="(min-width: 48rem) 45rem, 100vw"
          priority
          className="h-auto w-full rounded-(--radius-card) border border-line"
        />
      </div>
      <div className={styles.prose}>
        <Content components={components} />
      </div>
    </article>
  );
}
