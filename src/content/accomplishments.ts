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
    id: "dirty-trowel-award",
    category: "Research Awards",
    title: 'Archaeology "Dirty Trowel" Award',
    organization: "Florida Museum of Natural History",
    year: 2024,
    description:
      "Awarded for contribution to archaeology research through geospatial AI and GIS, given to one student annually.",
  },

  // Publications
  {
    id: "radar-qpe-paper",
    category: "Publications",
    title:
      "Accurate and Interpretable Radar Quantitative Precipitation Estimation with Symbolic Regression",
    authors: [
      "Zhang, O.",
      "Grissom, B.",
      "Pulido, J.",
      "Munoz-Ordaz, K.",
      "He, J.",
      "Cham, M.",
      "Jing, H.",
      "Qian, W.",
      "Wen, Y.",
      "Wang, J.",
    ],
    organization: "2024 IEEE International Conference on Big Data (BigData)",
    location: "Washington, D.C., United States",
    year: 2024,
    pages: "pp. 2244–2253",
    link: "https://doi.org/10.1109/BigData62323.2024.10825069",
  },

  // Research Presentations
  {
    id: "agu-2026-citizen-science",
    category: "Research Presentations",
    title:
      "Capacity Building to Analyze Citizen Science Data for Local Insights",
    authors: ["Zhang, O.", "Yang, D.", "Nickerson, C."],
    organization: "American Geophysical Union Annual Meeting",
    keywords: ["AGU"],
    location: "San Francisco, California",
    year: 2026,
    month: 12,
    format: "Talk",
  },
  {
    id: "forestsat-2026",
    category: "Research Presentations",
    title:
      "Forests from Space: Fusing Satellite Embeddings with NEON Field Data to Map Tree Mortality",
    authors: ["Zhang, O.", "Yang, D."],
    organization: "ForestSAT",
    location: "Gainesville, Florida",
    year: 2026,
    month: 5,
    format: "Talk",
  },
  {
    id: "iale-2026",
    category: "Research Presentations",
    title:
      "Resolving Fine-Grained Urban Agriculture Patterns Using GeoAI and Integrated Social–Environmental Sensing",
    authors: ["Zhao, C.", "Zhang, O.", "Liao, H.-Y.", "Cao, H.", "Qiu, J."],
    organization: "IALE Conference 2026",
    location: "Athens, Georgia",
    year: 2026,
    month: 4,
    format: "Talk",
  },
  {
    id: "agu-2025-emerge",
    category: "Research Presentations",
    title:
      "EMERGE: Participatory Science Outreach and Education for Mosquito Habitat Mapping",
    authors: ["Zhang, O.", "Hays, A.", "Nickerson, C.", "Yang, D."],
    organization: "American Geophysical Union Annual Meeting",
    keywords: ["AGU"],
    location: "New Orleans, Louisiana",
    year: 2025,
    month: 12,
    format: "Poster",
  },
  {
    id: "agu-2025-calibrating-globe",
    category: "Research Presentations",
    title:
      "Calibrating the Globe: A Framework to Transform Citizen Science Potential Bias into a Predictive Ecological Blueprint",
    authors: [
      "Yang, D.",
      "Li, Y.",
      "Huang, X.",
      "Zhang, O.",
      "Kasem, R.",
      "Barbato, T.",
      "Campbell, L.",
      "Low, R.",
      "Nelson, P.",
      "Mitchell, J.",
    ],
    organization: "American Geophysical Union Annual Meeting",
    keywords: ["AGU"],
    location: "New Orleans, Louisiana",
    year: 2025,
    month: 12,
    format: "Poster",
  },
  {
    id: "caps-2025-mosquito-mapping",
    category: "Research Presentations",
    title: "Engaging Community Scientists in Mosquito Mapping",
    authors: ["Zhang, O.", "Yang, D.", "Nickerson, C."],
    organization: "Conference for Advancing the Participatory Sciences",
    location: "Portland, Oregon",
    year: 2025,
    month: 5,
    format: "Poster",
    description: 'Poster awarded "Most Inspiring Emerging Work."',
  },
  {
    id: "caps-2025-multi-view",
    category: "Research Presentations",
    title:
      "Multi-View Citizen Science: Advancing Land Cover and Disease Risk Models with AI",
    authors: [
      "Yang, D.",
      "Huang, X.",
      "Mollalo, A.",
      "He, Y.",
      "Zhang, O.",
      "Mitchell, J.",
      "Low, R.",
      "Nelson, P.",
    ],
    organization: "Conference for Advancing the Participatory Sciences",
    location: "Portland, Oregon",
    year: 2025,
    month: 5,
    format: "Talk",
  },
  {
    id: "furc-2025-archaeology",
    category: "Research Presentations",
    title:
      "Finding Lost Archaeological Sites with AI: Object Detection with Remote Sensing",
    authors: ["Zhang, O.", "Rojas, R.", "Walker, J.", "Gauthier, N."],
    organization: "Florida Undergraduate Research Conference",
    location: "Tampa, Florida",
    year: 2025,
    month: 2,
    format: "Poster",
  },
  {
    id: "ieee-2024-radar-qpe",
    category: "Research Presentations",
    title:
      "Accurate and Interpretable Radar Quantitative Precipitation Estimation with Symbolic Regression",
    authors: [
      "Zhang, O.",
      "Grissom, B.",
      "Pulido, J.",
      "Munoz-Ordaz, K.",
      "He, J.",
      "Cham, M.",
      "Jing, H.",
      "Qian, W.",
      "Wen, Y.",
      "Wang, J.",
    ],
    organization: "IEEE International Conference on Big Data",
    location: "Washington, D.C.",
    year: 2024,
    month: 12,
    format: "Talk",
  },
  {
    id: "agu-2024-radar-qpe",
    category: "Research Presentations",
    title:
      "Polarimetric Quantitative Precipitation Estimation Aided by Accurate and Interpretable Symbolic Regression",
    authors: [
      "Zhang, O.",
      "Grissom, B.",
      "Pulido, J.",
      "Munoz-Ordaz, K.",
      "He, J.",
      "Cham, M.",
      "Jing, H.",
      "Qian, W.",
      "Wen, Y.",
      "Wang, J.",
    ],
    organization: "American Geophysical Union Annual Meeting",
    keywords: ["AGU"],
    location: "Washington, D.C.",
    year: 2024,
    month: 12,
    format: "Poster",
  },
  {
    id: "aaa-2024-archaeology",
    category: "Research Presentations",
    title:
      "Using Machine Learning to Document, Preserve, and Protect Southwest Florida's Archaeological Legacy",
    authors: ["Zhang, O.", "Gauthier, N.", "LeFebvre, M."],
    organization: "American Anthropological Association Annual Meeting",
    location: "Tampa, Florida",
    year: 2024,
    month: 11,
    format: "Talk (Invited)",
  },
  {
    id: "esra-2024-inactive-voters",
    category: "Research Presentations",
    title: "Action! Inactive Voters in Florida",
    authors: ["Zhang, O.", "Farmer, M.", "Smith, D."],
    organization: "Election Sciences, Reform, and Administration Conference",
    location: "Los Angeles, California",
    year: 2024,
    month: 5,
    format: "Poster",
  },

  // Outreach Presentations
  {
    id: "gulf-scholars-2026-civicscape",
    category: "Outreach Presentations",
    title: "CivicScape: Geospatial Education Platform for Gulf Civic Action",
    authors: ["Mai, C.", "Zhang, O."],
    organization: "Gulf Scholars Conference",
    location: "Gainesville, Florida",
    year: 2026,
    month: 3,
    format: "Poster",
  },
  {
    id: "scgis-2025-mapping-justice",
    category: "Outreach Presentations",
    title: "Mapping Justice: Teaching GIS for Climate Action",
    authors: ["Zhang, O.", "Ruiz, A."],
    organization: "Society for Conservation GIS International Conference",
    location: "Shepherdstown, West Virginia",
    year: 2025,
    month: 6,
    format: "Talk",
  },
  {
    id: "sustainable-futures-2025",
    category: "Outreach Presentations",
    title: "Data Science for Sustainable Development",
    authors: ["Zhang, O."],
    organization: "Sustainable Futures Summit",
    location: "Virtual",
    year: 2025,
    month: 5,
    format: "Talk",
  },
  {
    id: "gulf-scholars-2025-mapping-justice",
    category: "Outreach Presentations",
    title:
      "Mapping Justice: Empowering Youth to Design Geospatial Tools for Climate Action",
    authors: ["Zhang, O.", "Ruiz, A."],
    organization: "Gulf Scholars Conference",
    location: "Mobile, Alabama",
    year: 2025,
    month: 3,
    format: "Talk (Lightning Presentation) and Poster",
  },
  {
    id: "student-sustainability-2025",
    category: "Outreach Presentations",
    title: "Data Science for Sustainable Development",
    authors: ["Zhang, O.", "Valere, Z.", "Kamat, A."],
    organization: "Student Sustainability Summit",
    location: "Virtual, International",
    year: 2025,
    month: 3,
    format: "Talk (Workshop)",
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
    endYear: 2026,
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
  {
    id: "data-biodiversity",
    category: "Trainings",
    title: "Using Spatial Data for Biodiversity",
    organization:
      "NASA's Applied Remote Sensing Training Program (ARSET) and the United Nations Development Programme (UNDP)",
    year: 2026,
    description:
      "Took micro-course on biodiversity-based applications of remote sensing and spatial data analysis.",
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
