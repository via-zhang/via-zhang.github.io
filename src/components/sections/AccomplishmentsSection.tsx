import { GroupedFilteredList } from "@/components/GroupedFilteredList";
import { Section, SectionHeading, isExternal, TabLink } from "@/components/ui";
import { accomplishments, site } from "@/content";
import {
  type Accomplishment,
  accomplishmentCategories,
} from "@/content/schema";
import { currencyFormat, formatDate, slugify } from "@/lib/format";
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

function when({ year, month, endYear }: Accomplishment) {
  if (month) return formatDate(`${year}-${month}`);
  if (!endYear) return String(year);
  return `${year} – ${endYear === "present" ? "Present" : endYear}`;
}

// Author list with the site author's name in bold
function Authors({ names }: { names: string[] }) {
  return (
    <p className="mt-1 text-sm">
      {names.map((name, index) => (
        <span key={index}>
          {index > 0 && ", "}
          {name === site.author.citationName ? (
            <strong className="font-semibold text-ink">{name}</strong>
          ) : (
            name
          )}
        </span>
      ))}
    </p>
  );
}

function AccomplishmentItem({ item }: { item: Accomplishment }) {
  const details = [
    item.organization,
    item.location,
    when(item),
    item.format,
    item.pages,
    item.amount && currencyFormat.format(item.amount),
  ];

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
      {item.authors && <Authors names={item.authors} />}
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
    <Section id={id} title={label} headingInContent>
      <GroupedFilteredList
        heading={<SectionHeading id={id} title={label} />}
        groups={groups}
        items={accomplishments.map((item) => ({
          id: item.id,
          tags: [item.category],
          text: [
            item.title,
            item.category,
            ...(item.authors ?? []),
            ...item.keywords,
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
