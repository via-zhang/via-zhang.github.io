import { FilteredList } from "@/components/FilteredList";
import { MapCard } from "@/components/MapCard";
import { Section } from "@/components/ui";
import { maps } from "@/content";
import { visibleCounts } from "@/content/display";
import { homeSection } from "@/lib/navigation";

export function MapsSection() {
  const { id, label } = homeSection("maps");
  return (
    <Section
      id={id}
      title={label}
      intro="Cartography and visualizations, from the depth of rivers to the spread of wildfires."
    >
      <FilteredList
        items={maps.map((map) => ({ id: map.slug, text: [], tags: [] }))}
        entries={Object.fromEntries(
          maps.map((map) => [
            map.slug,
            <MapCard key={map.slug} map={map} headingLevel={3} />,
          ]),
        )}
        filterable={false}
        noun={["map", "maps"]}
        limit={visibleCounts.homeMaps}
        layout="masonry"
      />
    </Section>
  );
}
