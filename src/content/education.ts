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
      "Co-founded the Data Science for Sustainable Development university chapter.",
      "Ambassador for the Geography Department, sharing resources and opportunities with students.",
    ],
    link: {
      label: "See my courses as a subway map",
      url: "https://via-zhang.github.io/course-map/",
    },
    // Most recent first
    courses: [
      {
        code: "STA4241",
        name: "Statistical Learning in R",
        description:
          "Regression, classification, resampling, tree-based methods, support vector machines, and neural networks in R",
      },
      {
        code: "GLY4930",
        name: "Data and Analysis in Natural Sciences",
        description:
          "Statistical methods in R, applied to datasets from global earthquakes to carbon emissions and GDP",
      },
      {
        code: "GEO4938",
        name: "GeoAI for Conservation",
        description:
          "Research course applying GeoAI and remote sensing in a team to study conservation landscapes and protected areas in Africa",
      },
      {
        code: "ALS3200C",
        name: "AI in Agriculture and Life Science",
        description:
          "Trained neural networks in Python; final project trained a transformer model to predict disease from microbiome data",
      },
      {
        code: "GEO4938",
        name: "Advanced Remote Sensing",
        description:
          "Applied machine learning, time series, hyperspectral, LiDAR, and data fusion methods; presented the final project on mapping tree mortality at ForestSAT 2026",
      },
      {
        code: "CIS4301",
        name: "Information and Database Systems 1",
        description:
          "Managed and queried databases with SQL and Python; built a command-line database app with another student",
      },
      {
        code: "MAS4115",
        name: "Linear Algebra for Data Science",
        description:
          "Linear algebra for large datasets and machine learning in Python, from k-means clustering and SVD to gradient descent and neural networks",
      },
      {
        code: "GIS4424C",
        name: "Applications in GIS for Disease Ecology and Zoonotics",
        description:
          "Applied spatial statistics and ecological models in ArcGIS to field data on diseases shared by animals and humans",
      },
      {
        code: "GIS4037",
        name: "Digital Image Processing",
        description:
          "Processed Sentinel-2 imagery and LiDAR data in Google Earth Engine and ArcGIS Pro",
      },
      {
        code: "GEO4938",
        name: "Artificial Societies",
        description:
          "Agent-based models of human–environment interactions; built a NetLogo model of sea level rise",
      },
      {
        code: "GIS3043",
        name: "Foundations of GIS",
        description:
          "Identifying, analyzing, and visualizing spatial data across GIS applications",
      },
      {
        code: "STA4210",
        name: "Regression Analysis",
        description:
          "Linear and nonlinear regression models in R, with diagnostics and variable selection",
      },
      {
        code: "GEO6451",
        name: "Medical Geography",
        description:
          "Graduate course on geospatial methods in health; reviewed research on waste, pollution, and mosquito-borne disease risk",
      },
      {
        code: "COP3530",
        name: "Data Structures and Algorithms",
        description:
          "Algorithm design, sorting and searching, and data structures such as arrays, stacks, and queues",
      },
      {
        code: "CIS4905",
        name: "Individual Study in Computer Science",
        description:
          "Automated processing of synthetic aperture radar (SAR) data in Python to estimate soil moisture, for Terraview",
      },
      {
        code: "STA3100",
        name: "Programming With Data in R",
        description:
          "Importing, cleaning, modeling, and graphing data in R for reproducible analyses",
      },
      {
        code: "MAS3114",
        name: "Computational Linear Algebra",
        description:
          "Linear equations, matrices, vector spaces, and eigenvalues, solved in MATLAB",
      },
      {
        code: "GLY4930",
        name: "Geophysical Exploration of the Cryosphere",
        description:
          "Research course using Python and Markov chain Monte Carlo gravity inversions to map the seafloor beneath Antarctic ice shelves ([poster and code](https://github.com/via-zhang/map-cryo))",
      },
      {
        code: "GEO6938",
        name: "Radar & Satellite Meteorology",
        description:
          "Graduate course processing radar and satellite data with machine learning in MATLAB",
      },
      {
        code: "MAD2502",
        name: "Introduction to Computational Math",
        description:
          "Turning math ideas into Python code, across number theory, linear algebra, probability, and more",
      },
      {
        code: "GEO3162C",
        name: "Introduction to Quantitative Analysis for Geographers",
        description:
          "Statistics and hypothesis testing with geospatial data in JMP Pro and GeoDa",
      },
      {
        code: "GIS2114",
        name: "The World & Big Data",
        description:
          "Geospatial concepts and real-world uses of spatial data, from smart cities to disaster response",
      },
    ],
  },
]);
