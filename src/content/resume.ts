import { resumeSchema } from "./schema";

// The resume page combines these details with the experience and education data.
// Bullets here are the resume versions; an entry without bullets uses the full experience bullets.
export const resume = resumeSchema.parse({
  involvement: [
    "Data Science for Sustainable Development",
    "Gulf Scholar",
    "Florida Climate Institute Student Fellow",
  ],
  work: [
    {
      id: "skytruth",
      bullets: [
        "Updated cloud data pipelines to efficiently process marine habitat data with monthly updates in 30×30 Conservation Builder, an interactive map for evaluating potential protected areas.",
        "Configured features in 30×30 Conservation Builder to be accurately read by screen readers on multiple browsers.",
        "Sped up data loading by 8x (land) and 13x (ocean) and implemented monthly updates through cloud workflows using Python, Google Cloud, and GitHub for faster responsiveness in 30×30 Conservation Builder.",
        "Verified 300+ sources of marine oil pollution to be displayed in Cerulean, an open-source platform that uses machine learning and satellite imagery to reveal oil pollution.",
      ],
    },
    {
      id: "fire-neural-network",
      bullets: [
        "Created interactive ArcGIS Online dashboards displaying real-time lightning and wildfire data used by firefighters, along with instructional videos and user guides explaining how to understand the data.",
        "Created interactive story maps to document wildfires in Florida with satellite images in 2023 and 2024.",
        "Managed data in ArcGIS Online and created template dashboards to streamline workflows; applied ArcPy programming to automate mapmaking of wildfires in ArcGIS Pro, increasing efficiency and uniformity of maps.",
        "Analyzed 500+ satellite images to identify wildfire burns, which are shared with stakeholders via dashboards.",
      ],
    },
    {
      id: "geodi-lab",
      bullets: [
        "Led the development of a geospatial AI and participatory science digital curriculum as co-investigator of a grant, presented to 2,000+ students and teachers in Guatemala to support local environmental data collection.",
        "Created coding tutorials explaining how to analyze citizen science data with Python and Google Earth Engine, designed to raise awareness and encourage more participation in data collection for environmental research.",
        "Built a geospatial AI pipeline combining field, airborne, and satellite data from 30 NEON forest sites to map and forecast tree mortality.",
      ],
    },
    {
      id: "trubel",
      bullets: [
        "Curated open-source geospatial data hub with ArcGIS, making environmental data more accessible for education.",
        "Helped plan curriculum and coordinated Data Storytelling for Environmental Action, teaching 50+ young professionals ArcGIS Online and data analysis for local climate action, published in a reflection blog post.",
        "Helped manage Mapping Justice, a summer program teaching 20 high school students GIS for climate justice.",
        "Supported administrative work: tracking ArcGIS accounts, managing meetings, creating flyers and presentations.",
      ],
    },
  ],
  // These entries use their full experience bullets
  volunteer: [{ id: "team-rubicon" }, { id: "dssd" }],
  skills: [
    {
      heading: "Geographic Information Systems (GIS)",
      items: [
        "QGIS",
        "ArcGIS Pro",
        "ArcGIS Online",
        "PostGIS",
        "ArcPy Programming",
      ],
    },
    {
      heading: "Programming",
      items: [
        "Python",
        "R",
        "Google Earth Engine (Python & JavaScript APIs)",
        "JavaScript React",
        "SQL",
      ],
    },
    {
      heading: "Other",
      items: [
        "Grant Writing",
        "Data Management",
        "Airtable",
        "Photo/Video Editing",
        "Canva",
        "Git/GitHub",
        "Digital Art",
      ],
    },
  ],
  pdf: "/files/Olivia_Zhang_Resume.pdf",
});
