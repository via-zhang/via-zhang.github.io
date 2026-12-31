import { accomplishments } from "./accomplishments";
import { education } from "./education";
import { experiences } from "./experiences";
import { maps } from "./maps";
import { projectArticles } from "./projectArticles";
import { projects } from "./projects";
import { reflections } from "./reflections";
import { resume } from "./resume";
import { site } from "./site";
import { skills } from "./skills";

// Checks that links between data files point at entries that exist.
// Runs when the site builds, so a typo stops the build with a clear message.

function assertUnique(label: string, values: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) throw new Error(`Duplicate ${label}: "${value}"`);
    seen.add(value);
  }
}

function assertKnown(
  label: string,
  values: string[],
  known: Set<string>,
  owner: string,
) {
  for (const value of values) {
    if (!known.has(value))
      throw new Error(`${owner} refers to unknown ${label} "${value}"`);
  }
}

assertUnique(
  "project slug",
  projects.map((p) => p.slug),
);
assertUnique(
  "map slug",
  maps.map((m) => m.slug),
);
assertUnique(
  "experience id",
  experiences.map((e) => e.id),
);
assertUnique(
  "skill name",
  skills.map((s) => s.name),
);
assertUnique(
  "accomplishment id",
  accomplishments.map((a) => a.id),
);

const skillNames = new Set(skills.map((s) => s.name));
const reflectionSlugs = new Set(reflections.map((r) => r.slug));
const projectSlugs = new Set(projects.map((p) => p.slug));
const experienceIds = new Set(experiences.map((e) => e.id));

for (const project of projects) {
  assertKnown("skill", project.skills, skillNames, `Project "${project.slug}"`);
}
for (const { slug } of projectArticles) {
  assertKnown("project", [slug], projectSlugs, `Project article "${slug}"`);
}
for (const experience of experiences) {
  assertKnown(
    "reflection",
    experience.reflections,
    reflectionSlugs,
    `Experience "${experience.id}"`,
  );
}
assertKnown(
  "experience",
  [...resume.work, ...resume.volunteer].map((e) => e.id),
  experienceIds,
  "Resume",
);

export {
  accomplishments,
  education,
  experiences,
  maps,
  projectArticles,
  projects,
  reflections,
  resume,
  site,
  skills,
};
