import { siteSchema } from "./schema";

// Site-wide settings and author details, validated when the site builds
export const site = siteSchema.parse({
  title: "Olivia Zhang",
  description: "Portfolio and professional website of Olivia Zhang.",
  url: "https://via-zhang.github.io",
  author: {
    name: "Olivia Zhang",
    citationName: "Zhang, O.",
    roles: [
      "GIS Analyst",
      "Software Engineer",
      "Geospatial Data Engineer",
      "Artist",
      "Cartographer",
    ],
    bio: "Geography and data science student at the University of Florida, using GIS, geospatial AI, and design for climate action.",
    summary:
      "Passionate about how data storytelling, geographic information systems (GIS), and design can help us address climate change in an equitable and community-centered way, I study data science and geography with a minor in geospatial AI at the University of Florida. Whether it's designing maps, visualizing data, or building apps, I love to embrace creativity in everything I do. I am passionate about geospatial data science and technology for social good because of the endless opportunities to build connections and share stories.",
    photo: "author/Olivia_Zhang_Photo",
    photoAlt: "Portrait of Olivia Zhang",
    github: "https://github.com/via-zhang",
    linkedin: "https://www.linkedin.com/in/via-zhang",
  },
  links: [
    { label: "GitHub", url: "https://github.com/via-zhang" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/via-zhang" },
    { label: "Resume", url: "/resume/" },
  ],
  logo: "site/Logo_Green",
  favicon: "site/favicon",
});
