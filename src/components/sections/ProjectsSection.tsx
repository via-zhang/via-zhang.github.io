import { ProjectBrowser } from "@/components/ProjectBrowser";
import { projectBrowserProps } from "@/components/ProjectCard";
import { Section } from "@/components/ui";
import { projects } from "@/content";
import { visibleCounts } from "@/content/display";
import { projectTags } from "@/content/schema";
import { homeSection } from "@/lib/navigation";

export function ProjectsSection() {
  const { id, label } = homeSection("projects");
  return (
    <Section id={id} title={label}>
      <ProjectBrowser
        {...projectBrowserProps(projects)}
        tags={projectTags}
        limit={visibleCounts.projects}
      />
    </Section>
  );
}
