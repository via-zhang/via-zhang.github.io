import { TabLink } from "@/components/ui";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { education, experiences, resume, site } from "@/content";
import { formatDate, formatRange } from "@/lib/format";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.author.name}.`,
};

const experienceById = new Map(experiences.map((entry) => [entry.id, entry]));

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-ink pt-4">
      <h2 className="mb-4 label text-ink">{title}</h2>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

// Work or volunteer entries in resume order; resume bullets replace the full ones when given
function ExperienceList({ entries }: { entries: typeof resume.work }) {
  return entries.map(({ id, bullets }) => {
    const experience = experienceById.get(id)!;
    return (
      <article key={id}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="text-lg font-semibold">
            <TabLink
              href={experience.organization.url}
              className="hover:underline"
            >
              {experience.organization.name}
            </TabLink>
          </h3>
          {experience.location && (
            <p className="text-sm text-ink-muted">{experience.location}</p>
          )}
        </div>
        <ul>
          {experience.roles.map((role) => (
            <li
              key={role.title}
              className="flex flex-wrap items-baseline justify-between gap-x-4"
            >
              <span className="font-medium italic">{role.title}</span>
              <span className="text-sm text-ink-muted">
                {formatRange(role.start, role.end, true)}
                {role.partTime && " · Part-time"}
              </span>
            </li>
          ))}
        </ul>
        <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-ink-muted">
          {(bullets ?? experience.bullets).map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </article>
    );
  });
}

export default function ResumePage() {
  const contacts = site.links.filter((link) => link.url !== "/resume/");

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 print:py-0">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {site.author.name}
          </h1>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-ink-muted">
            {contacts.map((contact) => (
              <li key={contact.url}>
                <TabLink
                  href={contact.url}
                  className="hover:text-ink hover:underline"
                >
                  {contact.label}
                </TabLink>
              </li>
            ))}
          </ul>
        </div>
        <TabLink
          href={resume.pdf}
          download
          className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-on-navy transition-opacity hover:opacity-90 print:hidden"
        >
          Download PDF
        </TabLink>
      </header>

      <div className="space-y-10">
        <ResumeSection title="Education">
          {education.map((entry) => (
            <article key={entry.degree}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold">
                  {entry.institution.name}
                </h3>
                <p className="text-sm text-ink-muted">
                  {entry.institution.location}
                </p>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-medium italic">{entry.degree}</p>
                <p className="text-sm text-ink-muted">
                  Expected {formatDate(entry.expected)}
                </p>
              </div>
              <p className="mt-1">
                {[
                  entry.minor && `Minor in ${entry.minor}`,
                  entry.gpa && `GPA: ${entry.gpa}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="mt-1">
                <span className="font-medium">Involvement:</span>{" "}
                {resume.involvement.join(", ")}
              </p>
            </article>
          ))}
        </ResumeSection>

        <ResumeSection title="Experience">
          <ExperienceList entries={resume.work} />
        </ResumeSection>

        <ResumeSection title="Volunteer">
          <ExperienceList entries={resume.volunteer} />
        </ResumeSection>

        <ResumeSection title="Skills">
          <dl className="space-y-2">
            {resume.skills.map((group) => (
              <div key={group.heading}>
                <dt className="inline font-semibold">{group.heading}: </dt>
                <dd className="inline">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </ResumeSection>
      </div>
    </div>
  );
}
