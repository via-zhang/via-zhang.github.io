import { LinkedText, Section, TabLink, isExternal } from "@/components/ui";
import { education } from "@/content";
import { formatDate } from "@/lib/format";
import { homeSection } from "@/lib/navigation";

export function EducationSection() {
  const { id, label } = homeSection("education");
  return (
    <Section id={id} title={label}>
      <div className="space-y-10">
        {education.map((entry) => (
          <article
            key={entry.degree}
            className="grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-10"
          >
            <div>
              <h3 className="text-xl font-semibold">
                <TabLink
                  href={entry.institution.url}
                  className="underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  {entry.institution.name}
                </TabLink>
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                {entry.institution.location}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Expected {formatDate(entry.expected)}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-lg font-semibold">{entry.degree}</p>
                <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-ink-muted">
                  {entry.minor && (
                    <div className="flex gap-1.5">
                      <dt className="font-medium text-ink">Minor:</dt>
                      <dd>{entry.minor}</dd>
                    </div>
                  )}
                  {entry.gpa && (
                    <div className="flex gap-1.5">
                      <dt className="font-medium text-ink">GPA:</dt>
                      <dd>{entry.gpa}</dd>
                    </div>
                  )}
                </dl>
              </div>

              {entry.activities.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 marker:text-ink-muted">
                  {entry.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              )}

              {entry.link && (
                <p className="text-sm font-semibold">
                  <TabLink
                    href={entry.link.url}
                    className="underline underline-offset-4"
                  >
                    {entry.link.label}
                    {isExternal(entry.link.url) && (
                      <span aria-hidden="true"> ↗</span>
                    )}
                  </TabLink>
                </p>
              )}

              {entry.courses.length > 0 && (
                <details className="group rounded-(--radius-card) border border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                    Courses
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <dl className="grid gap-x-8 gap-y-4 border-t border-line px-5 py-4 sm:grid-cols-2">
                    {entry.courses.map((course) => (
                      <div key={course.code + course.name}>
                        <dt>
                          <span className="block label">{course.code}</span>
                          <span className="font-semibold">{course.name}</span>
                        </dt>
                        <dd className="text-sm text-ink-muted">
                          <LinkedText text={course.description} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
