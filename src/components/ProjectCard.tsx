import { ClickableCard } from "@/components/ClickableCard";
import { Picture } from "@/components/Picture";
import type { Project } from "@/content/schema";
import { formatRange } from "@/lib/format";
import { projectAnchor } from "@/lib/navigation";
import type { ProjectItem } from "./ProjectBrowser";
import { TagList, TabLink } from "./ui";

// Project card that opens the project when clicked anywhere. The title is plain text, so it can be
// selected and linked to; the image is the link for keyboards and screen readers.
export function ProjectCard({ project }: { project: Project }) {
  const titleId = `${projectAnchor(project.slug)}-title`;
  const details = [
    project.organization,
    formatRange(project.start, project.end),
  ].filter(Boolean);

  return (
    <ClickableCard
      href={project.url}
      id={projectAnchor(project.slug)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-(--radius-card) border border-line bg-paper transition-colors hover:border-ink has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-(--focus) data-highlighted:animate-highlight"
    >
      <TabLink
        href={project.url}
        aria-labelledby={titleId}
        className="block aspect-[16/10] overflow-hidden border-b border-line bg-surface focus-visible:outline-none"
      >
        <Picture
          media={project.image}
          alt={project.imageAlt}
          sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </TabLink>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 id={titleId} className="text-xl leading-snug font-semibold">
            {project.name}
          </h3>
          {details.length > 0 && (
            <p className="mt-1 text-sm text-ink-muted">{details.join(" · ")}</p>
          )}
        </div>
        <p className="text-ink-muted">{project.summary}</p>
        <TagList items={project.tags} label="Tags" />
      </div>
    </ClickableCard>
  );
}

// Search words and chip tags for the project browser
export function projectItem(project: Project): ProjectItem {
  return {
    id: project.slug,
    kind: project.kind,
    tags: project.tags,
    text: [
      project.name,
      project.summary,
      project.organization ?? "",
      ...project.tools,
      ...project.tags,
      ...project.skills,
    ],
  };
}

// Props for the project browser: search data plus each card, rendered here on the server
export function projectBrowserProps(projects: Project[]) {
  return {
    items: projects.map(projectItem),
    cards: Object.fromEntries(
      projects.map((project) => [
        project.slug,
        <ProjectCard key={project.slug} project={project} />,
      ]),
    ),
  };
}
