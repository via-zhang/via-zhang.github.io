import { z } from "zod";
import { mediaKeySchema } from "./media";

// Shared building blocks

// A month written as YYYY-MM, shown on the site with the month name ("March 2026")
export const monthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use the format YYYY-MM");

// A month (YYYY-MM), a season (YYYY-fall), or only a year (YYYY)
export const dateSchema = z
  .string()
  .regex(
    /^\d{4}(-(0[1-9]|1[0-2]|spring|summer|fall|winter))?$/,
    "Use the format YYYY-MM, YYYY-season (such as 2026-fall) or YYYY",
  );

// Validates a list of entries; typing the data with the schema's input gives autocomplete in the editor
export function parseList<T extends z.ZodType>(
  schema: T,
  entries: z.input<T>[],
): z.output<T>[] {
  return z.array(schema).parse(entries);
}

// A full web address, or a path on this site starting with "/"
export const hrefSchema = z.union([z.url(), z.string().startsWith("/")]);

// Lowercase words joined by hyphens, used in URLs and to refer to entries
export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase words joined by hyphens");

export const linkSchema = z.object({
  label: z.string(),
  url: hrefSchema,
});

// [longitude, latitude]
const positionSchema = z.tuple([
  z.number().min(-180).max(180),
  z.number().min(-90).max(90),
]);

// A study area: a single point, or a bounding box [west, south, east, north]
export const locationSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("point"), coordinates: positionSchema }),
  z.object({
    type: z.literal("area"),
    bbox: z.tuple([z.number(), z.number(), z.number(), z.number()]),
  }),
]);

// Categories used by the filter chips; each list is the single source for its section
export const projectTags = [
  "GIS",
  "AI/ML",
  "Software",
  "Writing",
  "Art",
] as const;
export const skillCategories = [
  "GIS & Remote Sensing",
  "Programming & Analysis",
  "Geospatial & Data Visualization",
  "Frontend & Full-Stack",
  "Cloud & Deployment",
  "Writing & Design",
] as const;
export const experienceCategories = ["GIS", "Coding", "Research"] as const;
export const accomplishmentCategories = [
  "Academic Awards",
  "Grants",
  "Research Awards",
  "Publications",
  "Research Presentations",
  "Outreach Presentations",
  "Travel Awards",
  "Fellowships",
  "Trainings",
  "Certificates",
] as const;

// Projects

export const projectSchema = z.object({
  slug: slugSchema,
  name: z.string(),
  kind: z.enum(["led", "contributed"]),
  image: mediaKeySchema,
  imageAlt: z.string(),
  start: dateSchema.optional(),
  // No end date means the project took place within the start date
  end: dateSchema.optional(),
  url: hrefSchema,
  tools: z.array(z.string()).default([]),
  // Organization the project was done with, if any
  organization: z.string().optional(),
  summary: z.string(),
  // Short text for the back of the hero hexagon
  blurb: z.string().max(110),
  tags: z.array(z.enum(projectTags)).min(1),
  // Names from the skills list
  skills: z.array(z.string()).default([]),
  location: locationSchema.optional(),
});

// Project articles (frontmatter of each MDX file); the other details come from the project's entry

export const projectArticleSchema = z.object({
  title: z.string(),
  date: z.iso.date().optional(),
});

// Maps

// One image of a map, or an animation that plays as a looping video
const mapViewSchema = z.object({
  label: z.string(),
  media: mediaKeySchema,
  alt: z.string(),
});

const mapFields = {
  slug: slugSchema,
  title: z.string(),
  // Links are written as [text](url)
  description: z.string(),
  tools: z.array(z.string()).default([]),
  link: linkSchema.optional(),
};

// A map has one image, or linked views that the card switches between.
// Either way, the parsed map lists its images as views.
export const mapSchema = z
  .union([
    z.object({ ...mapFields, media: mediaKeySchema, alt: z.string() }),
    z.object({ ...mapFields, views: z.array(mapViewSchema).min(2) }),
  ])
  .transform((map) => {
    if ("views" in map) return map;
    const { media, alt, ...fields } = map;
    return { ...fields, views: [{ label: map.title, media, alt }] };
  });

// Experience

export const roleSchema = z.object({
  title: z.string(),
  start: dateSchema,
  // No end date means the role is current
  end: dateSchema.optional(),
  partTime: z.boolean().default(false),
});

// A single bullet, or related bullets grouped under a heading
export const bulletSchema = z.union([
  z.string(),
  z.object({ heading: z.string(), items: z.array(z.string()).min(1) }),
]);

export const experienceSchema = z.object({
  id: slugSchema,
  organization: z.object({
    name: z.string(),
    url: z.url(),
    description: z.string(),
  }),
  location: z.string().optional(),
  // Newest role first
  roles: z.array(roleSchema).min(1),
  bullets: z.array(bulletSchema).min(1),
  categories: z.array(z.enum(experienceCategories)).min(1),
  tags: z.array(z.string()).default([]),
  links: z.array(linkSchema).default([]),
  // Slugs of related reflections
  reflections: z.array(slugSchema).default([]),
});

// Skills

export const skillSchema = z.object({
  name: z.string(),
  categories: z.array(z.enum(skillCategories)).min(1),
  summary: z.string(),
});

// Education

export const educationSchema = z.object({
  degree: z.string(),
  institution: z.object({
    name: z.string(),
    url: z.url(),
    location: z.string(),
  }),
  expected: monthSchema,
  gpa: z.string().optional(),
  minor: z.string().optional(),
  activities: z.array(z.string()).default([]),
  link: linkSchema.optional(),
  courses: z
    .array(
      z.object({
        code: z.string(),
        name: z.string(),
        // Links are written as [text](url)
        description: z.string(),
      }),
    )
    .default([]),
});

// Accomplishments

export const accomplishmentSchema = z.object({
  id: slugSchema,
  category: z.enum(accomplishmentCategories),
  title: z.string(),
  // Authors in citation order, for publications and presentations
  authors: z.array(z.string()).optional(),
  organization: z.string().optional(),
  location: z.string().optional(),
  year: z.number().int(),
  month: z.number().int().min(1).max(12).optional(),
  // A later year for awards that span several years, or "present"
  endYear: z.union([z.number().int(), z.literal("present")]).optional(),
  // Amount in US dollars
  amount: z.number().positive().optional(),
  // How it was presented, as in "Talk" or "Poster"
  format: z.string().optional(),
  // Page range of a publication, as in "pp. 2244–2253"
  pages: z.string().optional(),
  link: z.url().optional(),
  description: z.string().optional(),
  // Extra words that find this entry in search, such as abbreviations
  keywords: z.array(z.string()).default([]),
});

// Reflections (frontmatter of each MDX file)

export const reflectionSchema = z.object({
  title: z.string(),
  date: z.iso.date(),
  description: z.string(),
  hero: mediaKeySchema,
  heroAlt: z.string(),
  tags: z.array(z.string()).default([]),
});

// Resume: details only the resume needs; everything else comes from the sections above

const resumeEntrySchema = z.object({
  id: slugSchema,
  bullets: z.array(z.string()).optional(),
});

export const resumeSchema = z.object({
  // Skill lines grouped under a heading
  skills: z.array(
    z.object({ heading: z.string(), items: z.array(z.string()) }),
  ),
  // Involvement line under education
  involvement: z.array(z.string()),
  // Experience ids in display order, each with optional resume bullets
  // that replace the full experience bullets
  work: z.array(resumeEntrySchema),
  volunteer: z.array(resumeEntrySchema),
  pdf: z.string().startsWith("/"),
});

// Site settings and author details

export const siteSchema = z.object({
  title: z.string(),
  description: z.string(),
  url: z.url(),
  author: z.object({
    name: z.string(),
    // The author's name as written in author lists, shown in bold there
    citationName: z.string(),
    // Roles typed out one after another in the hero
    roles: z.array(z.string()).min(1),
    // Shown in the hero
    bio: z.string(),
    // Longer summary of the author
    summary: z.string(),
    photo: mediaKeySchema,
    photoAlt: z.string(),
    github: z.url(),
    linkedin: z.url(),
  }),
  // Profile links shown in the hero
  links: z.array(linkSchema),
  logo: mediaKeySchema,
  favicon: mediaKeySchema,
});

export type Project = z.infer<typeof projectSchema>;
export type MapEntry = z.output<typeof mapSchema>;
export type Bullet = z.infer<typeof bulletSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Accomplishment = z.infer<typeof accomplishmentSchema>;
export type Reflection = z.infer<typeof reflectionSchema>;
export type Resume = z.infer<typeof resumeSchema>;
export type Site = z.infer<typeof siteSchema>;
