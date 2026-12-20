import { Section } from "@/components/ui";
import { projects, skills } from "@/content";
import { skillCategories } from "@/content/schema";
import { homeSection } from "@/lib/navigation";
import { slugify } from "@/lib/format";
import { SkillExplorer, type SkillItem } from "./SkillExplorer";

const skillItems = skills.map((skill): SkillItem => {
  const used = projects.filter((project) =>
    project.skills.includes(skill.name),
  );
  return {
    id: slugify(skill.name),
    name: skill.name,
    summary: skill.summary,
    categories: skill.categories,
    projects: used.map(({ name, url }) => ({ name, url })),
  };
});

export function SkillsSection() {
  const { id, label } = homeSection("skills");
  return (
    <Section id={id} title={label}>
      <SkillExplorer skills={skillItems} categories={skillCategories} />
    </Section>
  );
}
