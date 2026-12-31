import { experienceSchema, parseList } from "./schema";

// Display order on the site: entries show in the order listed here
export const experiences = parseList(experienceSchema, [
  {
    id: "skytruth",
    organization: {
      name: "SkyTruth",
      url: "https://skytruth.org",
      description:
        "Conservation technology nonprofit building open-source tools that turn satellite imagery and geospatial data into environmental insight.",
    },
    location: "Remote",
    roles: [
      { title: "Software Engineer", start: "2026-09", partTime: true },
      { title: "Geospatial Intern", start: "2025-09", end: "2026-08" },
    ],
    bullets: [
      "Configured custom API behind the statistics and updated frontend panel in the 30×30 Conservation Builder, displaying protection coverage across different locations, protection levels, and habitats.",
      "Accelerated cloud data pipelines by up to 8× (land) and 13× (ocean) and implemented monthly updates through cloud workflows using Python, Google Cloud, and GitHub for faster responsiveness.",
      "Identified 35,000+ areas of significant elevation change after mountaintop mining in Central Appalachia through geospatial analysis with Google Earth Engine, released for public access via an API and interactive web app.",
      "Verified 300+ sources of marine oil pollution to be displayed in Cerulean, an open-source platform that uses machine learning and satellite imagery to reveal oil pollution.",
    ],
    categories: ["GIS", "Coding"],
    tags: ["Python", "QGIS", "Google Cloud", "Docker", "SQL", "Git/GitHub"],
    links: [
      {
        label: "30×30 Conservation Builder",
        url: "https://30x30.skytruth.org/conservation-builder",
      },
      {
        label: "Intern spotlight",
        url: "https://skytruth.org/blog/geospatial-intern-focuses-skills-on-analyzing-mountaintop-mining-impacts-and-developing-geospatial-software-for-30x30",
      },
    ],
  },
  {
    id: "world-wildlife-fund",
    organization: {
      name: "World Wildlife Fund",
      url: "https://www.worldwildlife.org/",
      description:
        "Global Science Team, Data & Technology. Global conservation nonprofit dedicated to protecting wildlife and natural resources.",
    },
    location: "Washington, D.C. (Summer), Remote (Fall)",
    roles: [
      {
        title: "Enterprise Geospatial Intern",
        start: "2026-03",
        partTime: true,
      },
    ],
    bullets: [
      "Created interactive dashboards and maps displaying key priority areas for conservation by developing pipeline to process and combine datasets about conservation values, threats, and mitigation actions.",
      "Served as main point of contact for access to geospatial software (ArcGIS Pro, Google Earth Engine, ERDAS), providing 50+ licenses and supporting teams with troubleshooting.",
      "Produced maps for international teams, showing flood and drought vulnerability in Namibia and green corridors, forests, and protected areas in the Democratic Republic of the Congo.",
      "Organized a data catalog to increase access to conservation datasets for download.",
      "Developed interactive Power BI dashboard showing internal geospatial software use over time, showcased on staff-wide website.",
      "Helped plan and host annual summit with 100+ attendees and 3 regional community calls to share geospatial projects and technical updates.",
    ],
    categories: ["GIS"],
    tags: ["GIS", "Microsoft Suite", "Programming"],
    links: [
      {
        label: "Intern spotlight",
        url: "https://www.linkedin.com/posts/some-of-the-most-important-conservation-work-share-7498398604814987264-TM_j",
      },
    ],
  },
  {
    id: "geodi-lab",
    organization: {
      name: "Geospatial Digital Informatics (GeoDI) Lab",
      url: "https://geodi.geog.ufl.edu",
      description:
        "Research lab (led by Dr. Di Yang) studying human-environment interactions with remote sensing, geospatial AI, and citizen science.",
    },
    location: "University of Florida",
    roles: [
      {
        title: "Undergraduate Research Assistant",
        start: "2024-10",
        partTime: true,
      },
    ],
    bullets: [
      "Led the development of a geospatial AI and participatory science digital curriculum as co-investigator of a grant, presented to 2,000+ students and teachers in Guatemala to support local environmental data collection.",
      "Created tutorials explaining how to analyze citizen science data with Python and Google Earth Engine, designed to raise awareness and encourage more participation in open-source data collection for NASA GLOBE.",
      "Built a geospatial AI pipeline combining field, airborne, and satellite data from 30 NEON forest sites to map and forecast tree mortality.",
      "Managing GitHub organization, project website, and lab website.",
    ],
    categories: ["GIS", "Research"],
    tags: [
      "Research",
      "Python",
      "Google Earth Engine",
      "High-Performance Computing",
      "Grant Writing",
    ],
  },
  {
    id: "fire-neural-network",
    organization: {
      name: "Fire Neural Network",
      url: "https://fireneuralnetwork.com",
      description:
        "Fire Neural Network gives firefighters timely alerts about lightning strikes likely to cause wildfires, through a combination of AI, lightning detection, and geographic information systems (GIS).",
    },
    location: "Gainesville, Florida",
    roles: [
      { title: "GIS Analyst", start: "2023-03", partTime: true },
      { title: "Intern", start: "2022-05", end: "2023-03" },
    ],
    bullets: [
      "Improved data processing workflows by developing Python script to automatically load cloud-optimized satellite imagery of fires and apply AI model to segment burned areas.",
      "Built interactive dashboards with lightning and fire data in ArcGIS Online, used by stakeholders to identify dangerous lightning likely to ignite wildfires.",
      "Created videos and user guides demonstrating each dashboard's features.",
      "Created interactive story maps to document wildfires in Florida with satellite images in 2023 and 2024.",
      "Managed data in ArcGIS Online and created template dashboards to streamline workflows; applied ArcPy programming to automate mapmaking of wildfires in ArcGIS Pro, increasing efficiency and uniformity of maps.",
      "Analyzed 500+ satellite images to locate burned areas from lightning-caused wildfires, featured in interactive dashboards and used to train machine learning model.",
    ],
    categories: ["GIS", "Coding"],
    tags: ["ArcGIS Suite", "Writing", "Video Editing", "Python", "Git/GitHub"],
    links: [
      {
        label: "GIS spotlight",
        url: "https://fireneuralnetwork.com/fountainn/blog/Launching_Into_GIS",
      },
    ],
  },
  {
    id: "florida-museum",
    organization: {
      name: "AI for Human Ecology Lab, Florida Museum of Natural History",
      url: "https://www.floridamuseum.ufl.edu",
      description:
        "Research lab (led by Dr. Nicolas Gauthier) applying AI to the study of biodiversity and cultural history.",
    },
    location: "University of Florida",
    roles: [
      {
        title: "Research Intern",
        start: "2024-01",
        end: "2026-12",
        partTime: true,
      },
    ],
    bullets: [
      "Built an automated workflow to georeference historical 1900s aerial imagery to 2.5 m accuracy.",
      "Led creation of 2D/3D web map of U.S. Gulf Coast sea levels from 26,000 years ago to 2150, combining tide-gauge records, IPCC AR6 projections, and ice-age reconstructions.",
      "Fine-tuned open-source object detection models in Python to identify archaeological sites in aerial photographs and LiDAR-derived digital elevation models.",
      "Applied machine learning in R to classify land cover on islands in satellite images with 90% accuracy.",
    ],
    categories: ["GIS", "Research", "Coding"],
    tags: ["Research", "ArcGIS Suite", "Python", "High-Performance Computing"],
    links: [{ label: "Lab website", url: "https://nick-gauthier.github.io" }],
    reflections: ["shell-mounds"],
  },
  {
    id: "geoplan-center",
    organization: {
      name: "Geo-Facilities Planning and Information Research (GeoPlan) Center",
      url: "https://www.geoplan.ufl.edu",
      description:
        "The GeoPlan Center provides geospatial data, training, and education to support land use, transportation, and environmental planning in Florida.",
    },
    location: "University of Florida",
    roles: [
      { title: "GIS Student Assistant", start: "2025-05", end: "2026-12" },
    ],
    bullets: [
      "Cleaned, standardized, and updated metadata for 20+ spatial datasets using ArcGIS Pro, featured in the Florida Geographic Data Library, an online library of free geospatial data for Florida.",
      "Created custom ArcGIS Pro tool with ArcPy for data processing with multi-polygons to simplify and standardize workflow.",
      "Revised geospatial AI activities for graduate GIS courses, keeping instructions clear and up-to-date.",
      "Reviewed flooding over 300+ bridges in ArcGIS Pro to support sea level rise mapping.",
    ],
    categories: ["GIS", "Coding"],
    tags: ["ArcGIS Suite", "Python (ArcPy)", "Data Quality"],
  },
  {
    id: "cdls",
    organization: {
      name: "Center for Developing Leadership in Science (CDLS), University of California, Los Angeles",
      url: "https://www.ioes.ucla.edu/cdls",
      description:
        "CDLS grows leaders who solve environmental problems and create pathways to sustainability.",
    },
    roles: [{ title: "Early-Career Fellow", start: "2024-12", end: "2026-12" }],
    bullets: [
      "Helped plan panel discussion about climate resilience, Thriving Futures: Building Climate-Resilient, Equitable, and Economically Sustainable Futures.",
      "Planned curriculum for GIS for Community Health, a program teaching community health promoters and recent graduates how to map issues impacting their communities using QGIS.",
    ],
    categories: ["GIS"],
    tags: ["QGIS", "Teaching"],
    links: [
      {
        label: "Fellow profile",
        url: "https://www.ioes.ucla.edu/person/olivia-zhang",
      },
      {
        label: "Fellow spotlight",
        url: "https://www.ioes.ucla.edu/mapping-community-cdls-fellow-olivia-zhang-on-climate-data-storytelling/",
      },
    ],
  },
  {
    id: "trubel",
    organization: {
      name: "trubel&co",
      url: "https://www.trubel.co",
      description:
        "trubel&co is a nonprofit that hosts educational programs for youth about using data, design, and technology for social justice.",
    },
    location: "Remote",
    roles: [
      { title: "Geospatial Data Intern", start: "2025-08", end: "2026-08" },
      { title: "Programs & GIS Intern", start: "2024-12", end: "2025-08" },
      { title: "Volunteer", start: "2023-12", end: "2024-12" },
    ],
    bullets: [
      "Developed automated Python process to organize data in ArcGIS Online across programs, resulting in a 30% decline in storage credit costs.",
      "Developed features for CivicScape, a full-stack educational platform for place-based learning.",
      "Supported grant applications totalling $10K for educational programs.",
      "Developed repository of publicly-available spatial datasets for students to use for GIS projects.",
      {
        heading: "Helped coordinate the following programs",
        items: [
          "Disaster Resilient Overtown, an educational program for Florida young professionals to gain GIS and data skills for climate and disaster resilience.",
          "Data Storytelling for Environmental Action, a 3-week program for 50+ young professionals teaching GIS and data analysis.",
          "Mapping Justice: Gulf Coast, a summer program teaching high school students how to leverage GIS, data, and design to address environmental issues.",
          "EcoGIS: Mapping Environmentally Just Futures, a 3-part virtual workshop series for students and young professionals about GIS for environmental justice in Florida.",
        ],
      },
    ],
    categories: ["GIS"],
    tags: [
      "ArcGIS Suite",
      "Python",
      "TypeScript",
      "Git/GitHub",
      "SQL",
      "Canva",
      "Grant Writing",
    ],
    reflections: ["trubel-summer", "gulf-scholars"],
  },
  {
    id: "umbc-reu",
    organization: {
      name: "University of Maryland, Baltimore County",
      url: "https://bigdatareu.umbc.edu",
      description:
        "NSF-funded Research Experience for Undergraduates program, Online Interdisciplinary Big Data Analytics in Science and Engineering.",
    },
    location: "Remote",
    roles: [
      { title: "Undergraduate Researcher", start: "2024-06", end: "2024-08" },
    ],
    bullets: [
      "Developed workflow incorporating regression and clustering in Python to improve estimates of rainfall rate from weather radar data, improving accuracy and generating interpretable equations.",
      "Organized code in UMBC's high-performance computing cluster.",
      "Collaborated with multidisciplinary team to write research paper, published in 2024 IEEE International Conference on Big Data.",
    ],
    categories: ["Research", "Coding"],
    tags: ["Python", "High-Performance Computing", "Writing"],
    links: [
      {
        label: "Published paper",
        url: "https://doi.org/10.1109/BigData62323.2024.10825069",
      },
    ],
  },
  {
    id: "team-rubicon",
    organization: {
      name: "Team Rubicon",
      url: "https://teamrubiconusa.org/",
      description: "Nonprofit leading international disaster response efforts.",
    },
    location: "Remote",
    roles: [{ title: "GIS Volunteer", start: "2025-10" }],
    bullets: [
      "Created interactive dashboard showing cellular coverage in Alaska for Typhoon Halong response planning.",
      "Documented flooded roads and fallen trees after Hurricane Melissa to support on-the-ground planning.",
    ],
    categories: ["GIS"],
    tags: ["ArcGIS Suite"],
    links: [
      {
        label: "Team Rubicon GIS Hub",
        url: "https://geo-teamrubiconusa.hub.arcgis.com/pages/tr-solutions~b98c384a3260441693eac4005adabcb9",
      },
    ],
    reflections: ["team-rubicon"],
  },
  {
    id: "dssd",
    organization: {
      name: "Data Science for Sustainable Development",
      url: "https://gainesville.dssdglobal.org/",
      description: "Students build tech projects for nonprofits.",
    },
    location: "University of Florida",
    roles: [
      { title: "Advisor", start: "2026-08" },
      { title: "Co-founder and President", start: "2024-08", end: "2026-08" },
    ],
    bullets: [
      "Led leadership team of 6 and managed 4 project teams of 20+ students to create products for partner organizations.",
      {
        heading: "Managed the following projects",
        items: [
          "Dashboard visualizing energy savings metrics for Local Energy Alliance Program.",
          "Data processing support to create accurate artificial reef database for Natrx and CCA Louisiana.",
          "Student and teacher workshops at Student Sustainability Summit and Sustainable Futures Summit.",
        ],
      },
    ],
    categories: ["Coding"],
    tags: ["Leadership", "Data Science"],
    links: [
      {
        label: "Projects",
        url: "https://gainesville.dssdglobal.org/projects",
      },
    ],
    reflections: ["s3-summit"],
  },
]);
