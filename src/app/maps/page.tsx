import type { Metadata } from "next";
import { FilteredList } from "@/components/FilteredList";
import { MapCard } from "@/components/MapCard";
import { maps } from "@/content";
import { visibleCounts } from "@/content/display";
import { stripLinks } from "@/lib/inlineLinks";

export const metadata: Metadata = {
  title: "Map Gallery",
  description:
    "Maps I've made, from the depth of rivers to the spread of wildfires.",
};

// Every theme used by a map, in order of first use
const themes = [...new Set(maps.flatMap((map) => map.themes))];

export default function MapsPage() {
  return (
    <div className="mx-auto max-w-(--container-page) px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Map Gallery
      </h1>
      <p className="mt-3 mb-10 max-w-2xl text-lg text-ink-muted">
        Maps I&apos;ve made, from the depth of rivers to the spread of
        wildfires.
      </p>
      <FilteredList
        items={maps.map((map) => ({
          id: map.slug,
          tags: map.themes,
          text: [
            map.title,
            stripLinks(map.description),
            ...map.themes,
            ...map.tools,
          ],
        }))}
        entries={Object.fromEntries(
          maps.map((map) => [
            map.slug,
            <MapCard key={map.slug} map={map} detailed headingLevel={2} />,
          ]),
        )}
        tags={themes}
        noun={["map", "maps"]}
        limit={visibleCounts.galleryMaps}
        layout="masonry"
      />
    </div>
  );
}
