import { bulletText } from "@/lib/bullets";
import { stripLinks } from "@/lib/inlineLinks";
import {
  accomplishments,
  experiences,
  maps,
  projects,
  reflections,
  skills,
} from "@/content";

// One result in the site-wide search
export type SearchEntry = {
  type: string;
  title: string;
  description: string;
  href: string;
  // Other words that should find this entry
  text: string[];
};

// Everything the site-wide search covers, built from the content files
export function buildSearchIndex(): SearchEntry[] {
  return [
    ...projects.map((project) => ({
      type: "Project",
      title: project.name,
      description: project.summary,
      href: project.url,
      text: [
        project.organization ?? "",
        ...project.tools,
        ...project.tags,
        ...project.skills,
      ],
    })),
    ...maps.map((map) => ({
      type: "Map",
      title: map.title,
      description: stripLinks(map.description),
      href: `/maps/#map-${map.slug}`,
      text: [...map.views.map((view) => view.label), ...map.tools],
    })),
    ...skills.map((skill) => ({
      type: "Skill",
      title: skill.name,
      description: skill.summary,
      href: "/#skills",
      text: skill.categories,
    })),
    ...experiences.map((experience) => ({
      type: "Experience",
      title: experience.organization.name,
      description: experience.roles.map((role) => role.title).join(", "),
      href: `/#experience-${experience.id}`,
      text: [
        experience.organization.description,
        ...bulletText(experience.bullets),
        ...experience.tags,
      ],
    })),
    ...reflections.map((reflection) => ({
      type: "Reflection",
      title: reflection.title,
      description: reflection.description,
      href: `/reflections/${reflection.slug}/`,
      text: reflection.tags,
    })),
    ...accomplishments.map((item) => ({
      type: "Accomplishment",
      title: item.title,
      description: item.description ?? item.category,
      href: `/#accomplishment-${item.id}`,
      text: [
        item.category,
        item.organization ?? "",
        ...(item.authors ?? []),
        ...item.keywords,
      ],
    })),
  ];
}
