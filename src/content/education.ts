import { educationSchema, parseList } from "./schema";

export const education = parseList(educationSchema, [
  {
    degree: "Bachelor of Science in Geography and Data Science",
    institution: {
      name: "University of Florida",
      url: "https://www.ufl.edu/",
      location: "Gainesville, Florida",
    },
    expected: "2027-05",
    gpa: "3.93 / 4.0",
    minor: "GeoAI and Geographic Analysis",
    activities: [
      "Co-founded the Data Science for Sustainable Development university chapter and The GeoScholar Journal.",
      "Ambassador for the Geography Department, sharing resources and opportunities with students.",
    ],
    courses: [
      {
        name: "Digital Image Processing",
        description:
          "Applied Google Earth Engine to process Earth observation data",
      },
      {
        name: "Artificial Societies",
        description:
          "Applied agent-based models to simulate disease flow, wildfire spread, erosion, and more",
      },
      {
        name: "GIS for Zoonotics and Disease Ecology",
        description:
          "Applied spatial analysis techniques to analyze patterns of diseases",
      },
      {
        name: "Introduction to Medical Geography",
        description: "Graduate course using ArcGIS to map diseases",
      },
      {
        name: "Radar & Satellite Meteorology",
        description:
          "Graduate course using MATLAB to process radar and satellite data",
      },
      {
        name: "Foundations of GIS",
        description:
          "Applied ArcGIS Pro for geospatial data analysis and mapping",
      },
      {
        name: "Geophysical Exploration of the Cryosphere",
        description:
          "Research course using Python to estimate and map the seafloor beneath ice shelves with Markov chain Monte Carlo gravity inversions",
      },
      {
        name: "Introduction to Quantitative Analysis for Geographers",
        description: "Conducted statistical tests with geospatial data",
      },
      {
        name: "Data Structures and Algorithms",
        description:
          "Learned algorithm complexity and data structures; worked on a final group project applying Dijkstra's Algorithm to find the shortest path on road networks in Python",
      },
      {
        name: "Programming with Data in R",
        description:
          "Learned data manipulation, visualization, and analysis with R",
      },
      {
        name: "Regression Analysis",
        description:
          "Applied various regression techniques to analyze real-world datasets with R",
      },
      {
        name: "Linear Algebra for Data Science",
        description:
          "Applied Python for matrix operations and dimensionality reduction",
      },
      {
        name: "Computational Linear Algebra",
        description: "Applied MATLAB to solve linear algebra problems",
      },
    ],
  },
]);
