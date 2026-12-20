import { GroupedFilteredList } from "@/components/GroupedFilteredList";
import { Section, isExternal, TabLink } from "@/components/ui";
import { accomplishments } from "@/content";
import {
  type Accomplishment,
  accomplishmentCategories,
} from "@/content/schema";
import { currencyFormat, slugify } from "@/lib/format";
import { homeSection } from "@/lib/navigation";

// Categories in schema order, skipping any without entries
const groups = accomplishmentCategories
  .map((category) => ({
    id: `accomplishments-${slugify(category)}`,
    title: category,
    itemIds: accomplishments
      .filter((item) => item.category === category)
      .map((item) => item.id),
  }))
  .filter((group) => group.itemIds.length > 0);

function years({ year, endYear }: Accomplishment) {
  if (!endYear) return String(year);
  return `${year} – ${endYear === "present" ? "Present" : endYear}`;
}

function AccomplishmentItem({ item }: { item: Accomplishment }) {
  const details = [item.organization, item.location, years(item)];
  if (item.amount) details.push(currencyFormat.format(item.amount));

  return (
    <article id={`accomplishment-${item.id}`}>
      <h4 className="font-semibold">
        {item.link ? (
          <TabLink href={item.link} className="underline underline-offset-4">
            {item.title}
            {isExternal(item.link) && <span aria-hidden="true"> ↗</span>}
          </TabLink>
        ) : (
          item.title
        )}
      </h4>
      <p className="mt-0.5 text-sm text-ink-muted">
        {details.filter(Boolean).join(" · ")}
      </p>
      {item.description && (
        <p className="mt-2 text-sm text-ink-muted">{item.description}</p>
      )}
    </article>
  );
}

export function AccomplishmentsSection() {
  const { id, label } = homeSection("accomplishments");
  return (
    <Section id={id} title={label}>
      <GroupedFilteredList
        groups={groups}
        items={accomplishments.map((item) => ({
          id: item.id,
          tags: [item.category],
          text: [
            item.title,
            item.category,
            item.organization ?? "",
            item.location ?? "",
            item.description ?? "",
            String(item.year),
          ],
        }))}
        entries={Object.fromEntries(
          accomplishments.map((item) => [
            item.id,
            <AccomplishmentItem key={item.id} item={item} />,
          ]),
        )}
        noun={["accomplishment", "accomplishments"]}
      />
    </Section>
  );
}
