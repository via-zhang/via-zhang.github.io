// Home page sections in page order; each id is the section's anchor
export const HOME_SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "maps", label: "Maps" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "accomplishments", label: "Accomplishments" },
] as const;

export type SectionId = (typeof HOME_SECTIONS)[number]["id"];

export function homeSection(id: SectionId) {
  return HOME_SECTIONS.find((section) => section.id === id)!;
}

// Links in the navigation bar: home sections, then separate pages
export const NAV_LINKS = [
  ...HOME_SECTIONS.map(({ id, label }) => ({ label, href: `/#${id}` })),
  { label: "Resume", href: "/resume/" },
];

// Id of a project's card in the Projects section, which hexagons link to
export const projectAnchor = (slug: string) => `project-${slug}`;
