import { FilteredList } from "@/components/FilteredList";
import { InfoTip } from "@/components/InfoTip";
import { ReflectionCard } from "@/components/ReflectionCard";
import {
  Section,
  SectionHeading,
  TagList,
  isExternal,
  TabLink,
} from "@/components/ui";
import { experiences, reflections } from "@/content";
import { visibleCounts } from "@/content/display";
import { type Experience, experienceCategories } from "@/content/schema";
import { formatRange } from "@/lib/format";
import { homeSection } from "@/lib/navigation";

const reflectionTitles = new Map(
  reflections.map((reflection) => [reflection.slug, reflection.title]),
);

function ExperienceEntry({ experience }: { experience: Experience }) {
  const { organization } = experience;
  return (
    <article
      id={`experience-${experience.id}`}
      className="grid gap-4 lg:grid-cols-[18rem_1fr] lg:gap-10"
    >
      <div>
        {/* The info button follows the last word of the name, even when the name wraps */}
        <div>
          <h3 className="mr-2 inline text-xl font-semibold">
            <TabLink
              href={organization.url}
              className="underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {organization.name}
            </TabLink>
          </h3>
          <InfoTip
            id={`about-${experience.id}`}
            label={`About ${organization.name}`}
          >
            {organization.description}
          </InfoTip>
        </div>
        {experience.location && (
          <p className="mt-1 text-sm text-ink-muted">{experience.location}</p>
        )}
        <ol className="mt-3 space-y-2" aria-label="Roles">
          {experience.roles.map((role) => (
            <li key={role.title}>
              <p className="font-semibold">{role.title}</p>
              <p className="text-sm text-ink-muted">
                {formatRange(role.start, role.end, true)}
                {role.partTime && " · Part-time"}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-4">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink-muted">
          {experience.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <TagList items={experience.tags} label="Tools" />
        {(experience.link || experience.reflections.length > 0) && (
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
            {experience.link && (
              <li>
                <TabLink
                  href={experience.link.url}
                  className="underline underline-offset-4"
                >
                  {experience.link.label}
                  {isExternal(experience.link.url) && (
                    <span aria-hidden="true"> ↗</span>
                  )}
                </TabLink>
              </li>
            )}
            {experience.reflections.map((slug) => (
              <li key={slug}>
                <TabLink
                  href={`/reflections/${slug}/`}
                  className="underline underline-offset-4"
                >
                  Reflection: {reflectionTitles.get(slug)}
                </TabLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const { id, label } = homeSection("experience");
  return (
    <Section id={id} title={label} headingInContent>
      <FilteredList
        heading={<SectionHeading id={id} title={label} />}
        items={experiences.map((experience) => ({
          id: experience.id,
          tags: experience.categories,
          text: [
            experience.organization.name,
            experience.organization.description,
            ...experience.roles.map((role) => role.title),
            ...experience.bullets,
            ...experience.tags,
          ],
        }))}
        entries={Object.fromEntries(
          experiences.map((experience) => [
            experience.id,
            <ExperienceEntry key={experience.id} experience={experience} />,
          ]),
        )}
        tags={experienceCategories}
        noun={["experience", "experiences"]}
        limit={visibleCounts.experiences}
        itemClassName="border-t border-line py-8 first:border-t-0 first:pt-2"
      />

      <div className="mt-16">
        <h3
          id="reflections"
          className="mb-6 text-2xl font-semibold tracking-tight"
        >
          Reflections
        </h3>
        <FilteredList
          items={reflections.map((reflection) => ({
            id: reflection.slug,
            text: [],
            tags: [],
          }))}
          entries={Object.fromEntries(
            reflections.map((reflection) => [
              reflection.slug,
              <ReflectionCard
                key={reflection.slug}
                reflection={reflection}
                headingLevel={4}
              />,
            ]),
          )}
          noun={["reflection", "reflections"]}
          limit={visibleCounts.reflections}
          layout="masonry"
        />
      </div>
    </Section>
  );
}
