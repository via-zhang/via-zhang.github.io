import { parseList, skillSchema } from "./schema";

// Skills show in this order within each category
export const skills = parseList(skillSchema, [
  // GIS & Remote Sensing
  {
    name: "ArcGIS Suite",
    categories: ["GIS & Remote Sensing"],
    icon: "skills/icon_earth",
    summary:
      "Experienced processing and visualizing spatial data in ArcGIS Pro, making Dashboards and Story Maps in ArcGIS Online, programming with ArcPy to automate workflows, making surveys with Survey123, and more.",
  },
  {
    name: "QGIS",
    categories: ["GIS & Remote Sensing"],
    icon: "skills/icon_earth",
    summary:
      "Experienced making maps, processing spatial data, and coding with the Python Console in QGIS.",
  },
  {
    name: "Google Earth Engine",
    categories: ["GIS & Remote Sensing"],
    icon: "skills/icon_earth",
    summary:
      "Experienced processing satellite imagery in a cloud environment and working with the Earth Engine Python and JavaScript APIs.",
  },

  // Programming & Analysis
  {
    name: "Python",
    categories: ["Programming & Analysis"],
    icon: "skills/icon_code",
    summary:
      "Experienced with data analysis libraries (NumPy, Pandas, SciPy), geospatial libraries (GeoPandas, Folium, gee), and machine learning libraries (scikit-learn, PyTorch).",
  },
  {
    name: "R/RStudio",
    categories: ["Programming & Analysis"],
    icon: "skills/icon_code",
    summary:
      "Experienced cleaning data, analyzing spatial data, training machine learning models, creating visualizations with R in RStudio, and building web apps with R Shiny.",
  },
  {
    name: "SQL",
    categories: ["Programming & Analysis", "GIS & Remote Sensing"],
    icon: "skills/icon_code",
    summary:
      "Experienced with managing and updating large geospatial databases with PostgreSQL.",
  },
  {
    name: "High-Performance Computing",
    categories: ["Programming & Analysis"],
    icon: "skills/icon_code",
    summary:
      "Experienced running code in multi-node GPU environments on high-performance computing clusters.",
  },
  {
    name: "MATLAB",
    categories: ["Programming & Analysis"],
    icon: "skills/icon_code",
    summary: "Experienced with processing and visualizing data in MATLAB.",
  },

  // Geospatial & Data Visualization
  {
    name: "MapLibre GL",
    categories: ["Geospatial & Data Visualization"],
    icon: "skills/icon_earth",
    summary:
      "Experienced building interactive web maps with vector tiles, custom styles, and 3D globes in MapLibre GL JS.",
  },
  {
    name: "Leaflet",
    categories: ["Geospatial & Data Visualization"],
    icon: "skills/icon_earth",
    summary:
      "Experienced building lightweight interactive web maps with Leaflet.",
  },
  {
    name: "OGC API",
    categories: ["Geospatial & Data Visualization"],
    icon: "skills/icon_earth",
    summary:
      "Experienced serving and loading geospatial data through OGC API standards.",
  },
  {
    name: "D3.js",
    categories: ["Geospatial & Data Visualization"],
    icon: "skills/icon_code",
    summary:
      "Experienced creating custom data visualizations for the web with D3.js.",
  },
  {
    name: "Three.js",
    categories: ["Geospatial & Data Visualization"],
    icon: "skills/icon_code",
    summary: "Experienced building 3D views of geospatial data with Three.js.",
  },

  // Frontend & Full-Stack
  {
    name: "TypeScript",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary:
      "Experienced building typed, maintainable web apps with TypeScript.",
  },
  {
    name: "JavaScript",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary:
      "Experienced building interactive web apps and data tools with JavaScript.",
  },
  {
    name: "HTML & CSS",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary:
      "Experienced building accessible, responsive page layouts with HTML and CSS.",
  },
  {
    name: "React",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary:
      "Experienced building interactive web apps and dashboards with React.",
  },
  {
    name: "Svelte",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary: "Experienced building interactive web apps and games with Svelte.",
  },
  {
    name: "Next.js",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary:
      "Experienced building static and server-rendered sites with Next.js, including this website.",
  },
  {
    name: "Node.js",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary:
      "Experienced writing build scripts, data processing tools, and servers with Node.js.",
  },
  {
    name: "FastAPI",
    categories: ["Frontend & Full-Stack"],
    icon: "skills/icon_code",
    summary: "Experienced building Python web APIs with FastAPI.",
  },

  // Cloud & Deployment
  {
    name: "Git/GitHub",
    categories: ["Cloud & Deployment"],
    icon: "skills/icon_code",
    summary:
      "Experienced with collaborative coding and version control in GitHub.",
  },
  {
    name: "CI/CD",
    categories: ["Cloud & Deployment"],
    icon: "skills/icon_code",
    summary:
      "Experienced automating checks, builds, and deployments with GitHub Actions.",
  },
  {
    name: "Cloudflare",
    categories: ["Cloud & Deployment"],
    icon: "skills/icon_code",
    summary: "Experienced deploying and serving web apps with Cloudflare.",
  },
  {
    name: "Google Cloud",
    categories: ["Cloud & Deployment"],
    icon: "skills/icon_code",
    summary: "Experienced running cloud workflows with Google Cloud.",
  },

  // Writing & Design
  {
    name: "Writing",
    categories: ["Writing & Design"],
    icon: "skills/icon_pen",
    summary:
      "Passionate about storytelling, science communication, and conveying data to a wide audience.",
  },
  {
    name: "Grant Writing",
    categories: ["Writing & Design"],
    icon: "skills/icon_pen",
    summary:
      "Led successful grant applications for education and research projects.",
  },
  {
    name: "LaTeX",
    categories: ["Writing & Design"],
    icon: "skills/icon_pen",
    summary: "Experienced writing academic papers in LaTeX using Overleaf.",
  },
  {
    name: "Canva",
    categories: ["Writing & Design"],
    icon: "skills/icon_pen",
    summary:
      "Experienced using Canva to create flyers, social media posts, and videos.",
  },
  {
    name: "Digital Art",
    categories: ["Writing & Design"],
    icon: "skills/icon_pen",
    summary: "Experienced creating digital artworks and videos.",
  },
]);
