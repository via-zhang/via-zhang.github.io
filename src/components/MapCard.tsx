import { MapViews } from "@/components/MapViews";
import { Media } from "@/components/Media";
import { splitLinks } from "@/lib/inlineLinks";
import type { MapEntry } from "@/content/schema";
import { TagList, isExternal, TabLink } from "./ui";

// A map with its description; the detailed version adds tools and a link
export function MapCard({
  map,
  detailed = false,
  headingLevel,
}: {
  map: MapEntry;
  detailed?: boolean;
  // Heading level of the title, to fit the page outline
  headingLevel: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as const;
  const images = map.views.map((view) => ({
    label: view.label,
    content: (
      <Media
        media={view.media}
        alt={view.alt}
        sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
        className="h-auto w-full"
      />
    ),
  }));
  return (
    <article
      id={`map-${map.slug}`}
      className="flex flex-col overflow-hidden rounded-(--radius-card) border border-line bg-paper"
    >
      {/* The whole map shows, at its own shape */}
      <div className="border-b border-line bg-surface">
        {images.length > 1 ? (
          <MapViews title={map.title} views={images} />
        ) : (
          images[0].content
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Heading className="text-xl leading-snug font-semibold">
          {map.title}
        </Heading>
        <p className="text-ink-muted">
          {splitLinks(map.description).map((part, index) =>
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
          )}
        </p>
        {detailed && (
          <>
            <TagList items={map.tools} label="Tools" />
            {map.link && (
              <TabLink
                href={map.link.url}
                className="mt-auto pt-1 text-sm font-semibold underline underline-offset-4"
              >
                {map.link.label}
                {isExternal(map.link.url) && <span aria-hidden="true"> ↗</span>}
              </TabLink>
            )}
          </>
        )}
      </div>
    </article>
  );
}
