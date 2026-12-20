import { TabLink } from "@/components/ui";
import { Picture } from "@/components/Picture";
import type { ReflectionEntry } from "@/content/reflections";
import { formatDay } from "@/lib/format";

// Reflection card; the title link covers the whole card and opens in a new tab
export function ReflectionCard({
  reflection,
  headingLevel,
}: {
  reflection: ReflectionEntry;
  // Heading level of the title, to fit the page outline
  headingLevel: 3 | 4;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-(--radius-card) border border-line bg-paper transition-colors hover:border-ink">
      <div className="aspect-[16/9] overflow-hidden border-b border-line bg-surface">
        <Picture
          media={reflection.hero}
          alt={reflection.heroAlt}
          sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-col gap-2 p-5">
        <p className="label">
          <time dateTime={reflection.date}>{formatDay(reflection.date)}</time>
        </p>
        <Heading className="text-lg leading-snug font-semibold">
          <TabLink
            href={`/reflections/${reflection.slug}/`}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-(--radius-card) after:focus-visible:outline-3 after:focus-visible:outline-(--focus)"
          >
            {reflection.title}
          </TabLink>
        </Heading>
        <p className="text-sm text-ink-muted">{reflection.description}</p>
      </div>
    </article>
  );
}
