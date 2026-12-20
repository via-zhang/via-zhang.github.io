"use client";

import { TabLink } from "@/components/ui";
import { type ReactNode, useState } from "react";

export type SkillItem = {
  id: string;
  name: string;
  summary: string;
  categories: string[];
  icon: ReactNode;
  projects: { name: string; url: string }[];
};

// Skills grouped by category. Choosing a skill shows its summary and the projects that use it.
export function SkillExplorer({
  skills,
  categories,
}: {
  skills: SkillItem[];
  categories: readonly string[];
}) {
  const [selectedId, setSelectedId] = useState(skills[0].id);
  const selected = skills.find((skill) => skill.id === selectedId)!;

  const groups = categories
    .map((category) => ({
      category,
      skills: skills.filter((skill) => skill.categories.includes(category)),
    }))
    .filter((group) => group.skills.length > 0);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {groups.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 label">{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill.id}>
                    <button
                      type="button"
                      aria-pressed={skill.id === selected.id}
                      aria-controls="skill-details"
                      onClick={() => setSelectedId(skill.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-left text-sm font-medium transition-colors hover:border-ink aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-on-navy"
                    >
                      {skill.icon}
                      {skill.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          id="skill-details"
          aria-live="polite"
          className="self-start rounded-(--radius-card) border border-line bg-surface p-6"
        >
          <h3 className="text-2xl font-semibold">{selected.name}</h3>
          <p className="mt-2 text-ink-muted">{selected.summary}</p>
          {selected.projects.length > 0 && (
            <>
              <h4 className="mt-5 mb-2 label">
                Projects using {selected.name}
              </h4>
              <ul className="space-y-1.5">
                {selected.projects.map((project) => (
                  <li key={project.url}>
                    <TabLink
                      href={project.url}
                      className="font-medium underline decoration-line underline-offset-4 hover:decoration-ink"
                    >
                      {project.name}
                    </TabLink>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </>
  );
}
