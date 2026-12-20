import { accomplishmentSchema, parseList } from "./schema";

// Grouped by category on the site; within a category, entries keep this order
export const accomplishments = parseList(accomplishmentSchema, [
  // Academic Awards
  {
    id: "marble-boyle",
    category: "Academic Awards",
    title: "Marble-Boyle Undergraduate Achievement Award",
    organization: "American Association of Geographers",
    year: 2027,
    description:
      "Recognized nationally for work bridging geographic science and computer science.",
  },
  {
    id: "gulf-scholar",
    category: "Academic Awards",
    title: "Gulf Scholar",
    year: 2025,
    endYear: 2026,
    description:
      "Awarded for summer 2025 and spring 2026 internship with nonprofit organization, trubel&co, to work on educational GIS tools for youth in Gulf communities.",
  },
  {
    id: "dunkle-award",
    category: "Academic Awards",
    title: "John R. and Fawn T. Dunkle Geography Award",
    organization: "University of Florida",
    year: 2025,
    description:
      "Awarded for academic excellence, leadership, and active involvement in geography programs, given to one University of Florida student annually.",
  },
  {
    id: "clas-deans-scholarship",
    category: "Academic Awards",
    title: "College of Liberal Arts and Sciences Dean's Scholarship",
    organization: "University of Florida",
    year: 2025,
    description: "Awarded for academic and extracurricular excellence.",
  },

  // Grants
  {
    id: "esip-grant",
    category: "Grants",
    title: "Co-Investigator, Earth Science Information Partners Grant",
    organization: "Earth Science Information Partners",
    year: 2026,
    amount: 20000,
    description: "Awarded to support open-source geospatial AI curriculum.",
  },
  {
    id: "gulf-scholars-funding",
    category: "Grants",
    title: "Gulf Scholars Experiential Learning Funding",
    year: 2026,
    amount: 5000,
    description:
      "Awarded to support student internships with nonprofit trubel&co for Gulf-related geospatial curriculum development.",
  },
  {
    id: "broward-youth-climate-fund",
    category: "Grants",
    title: "Broward Youth Climate Action Fund",
    organization: "Broward County",
    year: 2025,
    amount: 5000,
    description:
      "Awarded to support educational GIS program with nonprofit, trubel&co.",
  },

  // Research Awards
  {
    id: "geochallenge-2025",
    category: "Research Awards",
    title: "2025 Annual GeoChallenge Winner, 2nd Place",
    organization:
      "Esri and American Society for Photogrammetry and Remote Sensing (ASPRS)",
    year: 2025,
    link: "https://arcg.is/1v8X9r2",
    description:
      "Awarded for project applying geospatial AI to map hurricane impacts.",
  },
  {
    id: "capsc-poster-award",
    category: "Research Awards",
    title: "Poster Award: Most Inspiring Emerging Work",
    organization: "Conference for Advancing the Participatory Sciences",
    year: 2025,
    description:
      'Recognized for presenting about "Engaging Community Scientists in Mosquito Mapping" at the 2025 Conference for Advancing the Participatory Sciences.',
  },
  {
    id: "dirty-trowel-award",
    category: "Research Awards",
    title: 'Archaeology "Dirty Trowel" Award',
    organization: "Florida Museum of Natural History",
    year: 2024,
    description:
      "Awarded for contribution to archaeology research through geospatial AI and GIS, given to one student annually.",
  },

  // Travel Awards
  {
    id: "esiil-summit-travel",
    category: "Travel Awards",
    title: "ESIIL Innovation Summit: AI for Sustainability",
    organization: "Environmental Data Science Innovation & Impact Lab",
    location: "Boulder, Colorado",
    year: 2026,
  },
  {
    id: "geo-week-travel",
    category: "Travel Awards",
    title: "Geo Week, Andregg-Beasley Student Travel Award",
    organization: "American Society for Photogrammetry and Remote Sensing",
    location: "Denver, Colorado",
    year: 2026,
  },
  {
    id: "eds-summit-travel",
    category: "Travel Awards",
    title: "Environmental Data Science Summit",
    organization: "National Center for Ecological Analysis and Synthesis",
    location: "Santa Barbara, California",
    year: 2026,
  },
  {
    id: "environmental-joy-travel",
    category: "Travel Awards",
    title: "Global Environmental Justice Conference: Environmental Joy",
    organization: "Yale Center for Environmental Justice",
    location: "New Haven, Connecticut",
    year: 2025,
  },
  {
    id: "ieee-big-data-travel",
    category: "Travel Awards",
    title: "IEEE International Conference on Big Data",
    organization: "Institute of Electrical and Electronics Engineers",
    location: "Washington, D.C.",
    year: 2024,
  },

  // Fellowships
  {
    id: "cdls-fellow",
    category: "Fellowships",
    title: "Early-Career Fellow",
    organization:
      "Center for Developing Leadership in Science, University of California, Los Angeles",
    year: 2024,
    endYear: "present",
  },
  {
    id: "climate-fellow",
    category: "Fellowships",
    title: "Student Climate Fellow",
    organization: "Florida Climate Institute",
    year: 2025,
    endYear: 2026,
  },

  // Trainings
  {
    id: "young-voices-of-science",
    category: "Trainings",
    title: "Young Voices of Science",
    organization: "Hubbard Brook Research Foundation",
    year: 2025,
    description:
      "Received training in science communication and research outreach.",
  },

  // Certificates
  {
    id: "nvidia-deep-learning",
    category: "Certificates",
    title: "Fundamentals of Deep Learning",
    organization: "NVIDIA",
    year: 2024,
    link: "https://learn.nvidia.com/certificates?id=eQ5njD7lRwqqXlBV2T9pBA",
    description:
      "Improved skills in deep learning in Python, including data augmentation, transfer learning, and training neural networks using PyTorch.",
  },
  {
    id: "ai4all-ignite",
    category: "Certificates",
    title: "Ignite Accelerator Program",
    organization: "AI4ALL",
    year: 2024,
    link: "https://ai-4-all.org/ai4all-ignite",
    description:
      "Completed course about data processing, machine learning, and deep learning in Python; collaborated with another student to apply time series models in Python to forecast global temperature changes; presented at AI4ALL's symposium.",
  },
  {
    id: "esri-gis-climate-action",
    category: "Certificates",
    title: "GIS for Climate Action",
    organization: "Esri",
    year: 2023,
    description:
      "Completed 6-week training about applying ArcGIS to understand climate impacts and tell stories from data.",
  },
  {
    id: "esri-spatial-data-science",
    category: "Certificates",
    title: "Spatial Data Science: The New Frontier in Analytics",
    organization: "Esri",
    year: 2023,
    description:
      "Completed 6-week training about preparing spatial data through data engineering methods, processing data (suitability analysis, predictive modeling, and object detection), and communicating results in engaging ways using ArcGIS tools.",
  },
]);
