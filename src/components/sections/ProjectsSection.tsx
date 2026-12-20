import { ProjectBrowser } from "@/components/ProjectBrowser";
import { projectBrowserProps } from "@/components/ProjectCard";
import { Section, SectionHeading } from "@/components/ui";
import { projects } from "@/content";
import { visibleCounts } from "@/content/display";
import { projectTags } from "@/content/schema";
import { homeSection } from "@/lib/navigation";

export function ProjectsSection() {
  const { id, label } = homeSection("projects");
  return (
    <Section id={id} title={label} headingInContent>
      <ProjectBrowser
        heading={<SectionHeading id={id} title={label} />}
        {...projectBrowserProps(projects)}
        tags={projectTags}
        limit={visibleCounts.projects}
      />
    </Section>
  );
}
