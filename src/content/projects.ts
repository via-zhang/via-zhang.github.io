import { parseList, projectSchema } from "./schema";

// All projects. Order here is display order: add new projects at the top.
export const projects = parseList(projectSchema, [
  {
    slug: "bird-art-atlas",
    name: "Bird Art Atlas",
    kind: "led",
    image: "projects/app_bird_art_atlas",
    imageAlt: "Screenshot of the Bird Art Atlas globe with hand-drawn birds",
    start: "2026-10",
    url: "https://via-zhang.github.io/global-nature-art/",
    tools: ["JavaScript", "React", "MapLibre GL"],
    summary:
      "Hand-drawn birds from iNaturalist observations, placed on an interactive 3D globe.",
    blurb: "Hand-drawn birds from iNaturalist, placed on a 3D globe.",
    tags: ["GIS", "Art", "Software"],
    skills: ["JavaScript", "React", "MapLibre GL", "Digital Art", "Git/GitHub"],
  },
  {
    slug: "shade-our-schools",
    name: "Mapping Urban Heat Islands at Schools",
    kind: "led",
    image: "projects/story_shade_our_schools",
    imageAlt: "Story map cover about shade and heat at Miami schools",
    start: "2026-01",
    end: "2026-04",
    url: "https://storymaps.arcgis.com/stories/3fd093ae327045c4b6a052c917977cd6",
    tools: ["Python", "ArcGIS Pro"],
    organization: "Fairchild Tropical Botanic Garden",
    summary:
      "In Miami schools, shaded areas are 10.3°F cooler than areas in the sun. This story map visualizes 1,000 student-collected data points about relationships between shade, ground cover, and heat at schools in South Florida.",
    blurb:
      "Shaded areas at Miami schools are 10.3°F cooler. A story map of 1,000 student data points.",
    tags: ["GIS", "AI/ML", "Writing"],
    skills: ["Python", "ArcGIS Suite", "Writing"],
  },
  {
    slug: "forests-from-space",
    name: "Forests from Space: Mapping Tree Mortality",
    kind: "led",
    image: "projects/forests-from-space/new_areas_full",
    imageAlt:
      "Aerial photos and maps of predicted dead canopy for forests in California, Colorado, and Oregon",
    start: "2026-fall",
    url: "/projects/forests-from-space/",
    tools: ["Python"],
    organization:
      "Geospatial Digital Informatics Lab at the University of Florida",
    summary:
      "Comparing geospatial AI methods to map tree mortality with field surveys, airborne data, satellites, and aerial photos across 30 NEON forest sites.",
    blurb:
      "Mapping dead trees with field, airborne, and satellite data from 30 NEON forest sites.",
    tags: ["GIS", "AI/ML", "Writing"],
    skills: ["Python", "Writing"],
  },
  {
    slug: "mountaintop-mining",
    name: "Mapping Impacts of Mining",
    kind: "led",
    image: "projects/skytruth_mining",
    imageAlt: "Map of elevation change from mountaintop mining in Appalachia",
    start: "2025-09",
    end: "2026-04",
    url: "https://skytruth.org/2026/04/mountaintop-mining-elevation-disturbance-data-available-for-open-access-through-api/",
    tools: ["Python", "ArcGIS Pro"],
    organization: "SkyTruth",
    summary:
      "As a Geospatial Intern at SkyTruth, I analyzed pre- and post-mining elevation data to map the impacts of mountaintop mining in Appalachia, identifying 35,000+ areas of significant elevation change shared for public access via an API, web app, and blog post.",
    blurb:
      "35,000+ areas of elevation change from mountaintop mining, mapped and shared openly.",
    tags: ["GIS", "Writing"],
    skills: [
      "Python",
      "ArcGIS Suite",
      "Google Earth Engine",
      "Writing",
      "OGC API",
      "Git/GitHub",
    ],
  },
  {
    slug: "florida-plat-puzzles",
    name: "Puzzles of Florida's Past",
    kind: "led",
    image: "projects/app_florida_plat_puzzles",
    imageAlt:
      "Screenshot of a puzzle made from a hand-drawn 19th-century map of Florida",
    start: "2026-10",
    url: "https://via-zhang.github.io/florida-plat-puzzles/",
    tools: ["Svelte", "Vite", "TypeScript"],
    organization:
      "AI for Human Ecology Lab at the Florida Museum of Natural History",
    summary:
      "Puzzle map game to piece together 19th-century hand-drawn maps of Florida.",
    blurb:
      "A puzzle game to piece together hand-drawn 19th-century maps of Florida.",
    tags: ["GIS", "Software"],
    skills: ["TypeScript", "Svelte", "Git/GitHub"],
  },
  {
    slug: "global-climate-stripes",
    name: "Global Climate Stripes",
    kind: "led",
    image: "projects/global-climate-stripes/cover",
    imageAlt:
      "Globe with an area of Western Europe selected, above its temperature history shown as climate stripes and as a vinyl record",
    start: "2026-07",
    url: "/projects/global-climate-stripes/",
    tools: ["Node.js", "React", "D3.js"],
    summary:
      "Interactive web app that turns temperature change for any area you draw into climate stripes or a playable vinyl record, inspired by the climate stripes created by Professor Ed Hawkins.",
    blurb:
      "Draw any area to see its temperature change as stripes or hear it as a vinyl record.",
    tags: ["GIS", "Software"],
    skills: ["JavaScript", "React", "Node.js", "D3.js", "Git/GitHub"],
  },
  {
    slug: "emerge-geoai",
    name: "GeoAI for Participatory Science",
    kind: "led",
    image: "projects/proj_emerge_geoai",
    imageAlt: "Cover page of the GeoAI for Participatory Science lessons",
    start: "2026-01",
    end: "2026-04",
    url: "https://geo-di-lab.github.io/emerge-geoai/intro.html",
    tools: ["Python"],
    organization:
      "Geospatial Digital Informatics Lab at the University of Florida",
    summary:
      "As co-investigator of a project funded by an ESIP grant, I developed educational lessons about how to apply geospatial AI to analyze data from participatory science projects, such as iNaturalist and GLOBE.",
    blurb:
      "Lessons on using geospatial AI with iNaturalist and GLOBE data, funded by an ESIP grant.",
    tags: ["GIS", "AI/ML", "Writing"],
    skills: ["Python", "Writing", "Grant Writing", "Git/GitHub"],
  },
  {
    slug: "rocky-mountain-esa-banner",
    name: "Temperature Data Artwork for Rocky Mountain ESA Chapter",
    kind: "led",
    image: "projects/rocky_mountains_esa_banner",
    imageAlt:
      "Banner of a mountain range made from a temperature data visualization",
    start: "2026-07",
    url: "https://www.nrel.colostate.edu/understanding-temperature-change-through-art-creating-a-banner-for-the-rocky-mountain-chapter/",
    tools: ["Python", "Inkscape"],
    summary:
      "Analyzed temperature change over time for the Rocky Mountain National Park and designed a banner incorporating the data visualization in a mountain range.",
    blurb:
      "A banner that turns Rocky Mountain temperature change into a mountain range.",
    tags: ["Art"],
    skills: ["Python", "Digital Art"],
  },
  {
    slug: "hurricane-geoai",
    name: "Mapping Hurricane Impacts with GeoAI",
    kind: "led",
    image: "projects/story_hurricane_katrina",
    imageAlt:
      "Story map cover about hurricane damage mapped with geospatial AI",
    start: "2026-01",
    url: "https://arcg.is/1v8X9r2",
    tools: ["ArcGIS Pro", "Python"],
    summary:
      "An analysis of the environmental damage caused by Hurricanes Melissa (2025), Maria (2017), and Katrina (2005) with geospatial AI. Won 2nd place in the 2025 Esri and ASPRS Annual GeoChallenge.",
    blurb:
      "Hurricane damage mapped with GeoAI. 2nd place, 2025 Esri and ASPRS GeoChallenge.",
    tags: ["GIS", "AI/ML"],
    skills: ["ArcGIS Suite", "Python"],
  },
  {
    slug: "satellite-pixels",
    name: "Photo to Satellite Pixel Mosaic",
    kind: "led",
    image: "projects/satellite-pixels/cover",
    imageAlt:
      "Photo of a river at dusk, half rebuilt from satellite images and half swirling along wind lines",
    start: "2026-11",
    url: "/projects/satellite-pixels/",
    tools: ["Svelte", "Vite", "TypeScript"],
    summary:
      "Web app to turn any photo into a mosaic of satellite images from around the world, or paint its colors along wind patterns.",
    blurb:
      "Turn any photo into a mosaic of satellite images, or paint its colors along wind patterns.",
    tags: ["Art", "GIS", "Software"],
    skills: ["TypeScript", "Svelte", "Git/GitHub"],
  },
  {
    slug: "florida-pixels",
    name: "Florida Pixels: Finding Look-Alike Landscapes",
    kind: "led",
    image: "projects/florida_pixels",
    imageAlt:
      "Satellite map of Florida beside a 3D cloud of the same pixels arranged by similarity",
    start: "2027-01",
    url: "https://via-zhang.github.io/florida-pixels/",
    tools: ["Python", "TypeScript", "WebGL"],
    summary:
      "For three in four patches of Florida, the closest look-alike is in a different county. This interactive map splits the state into 600k+ satellite pixels, arranges them by similarity in 2D and 3D, and shows how far each one is from its best match.",
    blurb:
      "Explore 600k+ satellite pixels of Florida, and find each one's closest look-alike.",
    tags: ["GIS", "AI/ML"],
    skills: ["Python", "TypeScript"],
  },
  {
    slug: "olivemaps",
    name: "OliveMaps: Map Art Shop",
    kind: "led",
    image: "maps/fl_rem_cartographic",
    imageAlt: "Relative elevation maps of three Florida rivers",
    url: "https://www.etsy.com/shop/OliveMaps",
    summary:
      "A small online shop selling original art and map designs on stickers, mugs, and more.",
    blurb:
      "A small online shop selling original art and map designs on stickers, mugs, and more.",
    tags: ["GIS"],
    skills: ["ArcGIS Suite", "Python"],
  },
  {
    slug: "globe-land-cover",
    name: "GLOBE Land Cover 3D Visualization",
    kind: "led",
    image: "projects/project_globe_land_cover",
    imageAlt: "Screenshot of the GLOBE land cover map and 3D visualization",
    start: "2026-09",
    url: "https://via-zhang.github.io/globe-land-cover/",
    tools: ["JavaScript", "React", "MapLibre GL", "Three.js"],
    summary:
      "Interactive map and 3D visualizations of NASA GLOBE land cover observations.",
    blurb:
      "Interactive map and 3D views of NASA GLOBE land cover observations.",
    tags: ["GIS", "Software"],
    skills: ["JavaScript", "React", "MapLibre GL", "Three.js", "Git/GitHub"],
  },
  {
    slug: "sea-level-rise",
    name: "Sea Level Rise Visualizations",
    kind: "led",
    image: "projects/app_sea_level_rise",
    imageAlt: "Screenshot of a 3D map of sea levels on the U.S. Gulf Coast",
    start: "2025",
    end: "2026",
    url: "https://via-zhang.github.io/sea-level-rise/",
    tools: ["JavaScript", "React", "MapLibre GL"],
    organization:
      "AI for Human Ecology Lab at the Florida Museum of Natural History",
    summary:
      "An interactive 2D/3D map of past and future sea levels on the U.S. Gulf Coast, from the last ice age to 2150.",
    blurb: "Gulf Coast sea levels in 2D and 3D, from the last ice age to 2150.",
    tags: ["GIS", "Software"],
    skills: ["JavaScript", "React", "MapLibre GL", "Git/GitHub", "Cloudflare"],
  },
  {
    slug: "emerge-lessons",
    name: "Community Science Data Analysis Tutorials",
    kind: "led",
    image: "projects/emerge_lesson",
    imageAlt: "Page from the community science data analysis tutorials",
    start: "2025-06",
    end: "2025-08",
    url: "https://geo-di-lab.github.io/emerge-lessons",
    tools: ["Python", "Google Earth Engine", "GitHub"],
    organization:
      "Geospatial Digital Informatics Lab at the University of Florida",
    summary:
      "Co-created a digital textbook that includes coding tutorials, showing how to analyze environmental and crowdsourced data using Python and Google Earth Engine.",
    blurb:
      "A digital textbook of coding tutorials for environmental and crowdsourced data.",
    tags: ["GIS", "AI/ML", "Writing"],
    skills: [
      "Python",
      "Google Earth Engine",
      "Git/GitHub",
      "Writing",
      "Git/GitHub",
    ],
  },
  {
    slug: "over-the-years",
    name: "Over the Years, Storytelling with Data",
    kind: "led",
    image: "projects/art_over_the_years",
    imageAlt:
      "Digital self portrait overlaid with sea level lines and a flooding timelapse",
    start: "2024-08",
    url: "https://via-zhang.github.io/climate-storytelling",
    tools: ["ArcGIS Pro", "Python (ArcPy)"],
    summary:
      'Featuring a timelapse of projected flooding from sea level rise up to 10 feet in South Florida, a graph of sea levels (1994-2023) off the coast of Southeast Florida, and a personal portrait, this artwork explores data visualization as an avenue for climate storytelling. "Over the Years" was on display in Queens, New York at the Queens Council on the Arts in partnership with Ofrenda Fest from September to December 2024.',
    blurb:
      "Sea level rise data and a self portrait, exhibited in Queens, New York.",
    tags: ["GIS", "Art"],
    skills: ["ArcGIS Suite", "Python", "Digital Art"],
  },
  {
    slug: "jigsat",
    name: "jigSAT, Satellite Imagery Puzzle Game",
    kind: "led",
    image: "projects/proj_jigsat",
    imageAlt: "Screenshot of a jigsaw puzzle made from a satellite image",
    start: "2026-01",
    url: "https://via-zhang.github.io/jigsat-puzzle/",
    tools: ["TypeScript", "React", "Leaflet"],
    summary:
      "A game that allows users to explore satellite imagery by solving puzzles.",
    blurb: "Explore satellite imagery by solving puzzles.",
    tags: ["GIS", "Software"],
    skills: ["TypeScript", "React", "Leaflet", "Git/GitHub"],
  },
  {
    slug: "mosquito-dashboard",
    name: "Community Science for Mosquito Mapping Dashboard",
    kind: "led",
    image: "projects/dashboard_globe_community_science",
    imageAlt:
      "Dashboard of community science observations of mosquito habitats",
    start: "2024-05",
    url: "https://experience.arcgis.com/experience/15c3e38176ec44d1a2f250c218343b4b",
    tools: ["ArcGIS Online", "Data from API"],
    organization:
      "Geospatial Digital Informatics Lab at the University of Florida",
    summary:
      "I created this dashboard to visualize community science data (collected by people around the world) about mosquito habitats.",
    blurb:
      "A dashboard of mosquito habitat data collected by people around the world.",
    tags: ["GIS"],
    skills: ["ArcGIS Suite"],
  },
  {
    slug: "shell-mounds",
    name: "Mapping Florida's Coastal Archaeological History",
    kind: "led",
    image: "projects/pres_shell_mounds",
    imageAlt: "Title slide of the shell mound detection presentation",
    start: "2024-01",
    end: "2024-11",
    url: "/reflections/shell-mounds/",
    tools: ["QGIS", "ArcGIS Pro", "Roboflow", "Python"],
    organization:
      "AI for Human Ecology Lab at the Florida Museum of Natural History",
    summary:
      "I worked on a research project to map archaeological shell mound sites using open-source geospatial AI models and presented our results at the 2024 American Anthropological Association Annual Meeting.",
    blurb:
      "Detecting archaeological shell mounds in Florida with open-source GeoAI models.",
    tags: ["GIS", "AI/ML"],
    skills: ["QGIS", "ArcGIS Suite", "Python", "High-Performance Computing"],
  },
  {
    slug: "thrive-search",
    name: "Central Florida Policy Database",
    kind: "led",
    image: "projects/proj_thrive_search",
    imageAlt: "Screenshot of the Central Florida policy database search page",
    start: "2026-03",
    url: "https://dssd-gnv.github.io/thrive-search/",
    tools: ["TypeScript", "React"],
    summary:
      "Led development of a searchable database for Thrive Central Florida, used by 300+ community leaders to identify research and papers about sustainable development in Central Florida.",
    blurb:
      "A searchable research database used by 300+ community leaders in Central Florida.",
    tags: ["Software"],
    skills: ["TypeScript", "React", "Git/GitHub"],
  },
  {
    slug: "land-cover-change",
    name: "Land Cover Change Web App",
    kind: "led",
    image: "projects/land_cover",
    imageAlt: "Screenshot of the land cover change web app",
    start: "2025-09",
    url: "https://via-zhang.users.earthengine.app/view/land-cover",
    tools: ["Google Earth Engine"],
    summary: "Interactive web app visualizing land cover change over 20 years.",
    blurb: "Twenty years of land cover change in an interactive web app.",
    tags: ["GIS"],
    skills: ["Google Earth Engine", "JavaScript"],
  },
  {
    slug: "miami-sea-level-story",
    name: "Sea Level Rise in Miami",
    kind: "led",
    image: "projects/story_miami_20240130_sentinel2",
    imageAlt: "Sentinel-2 satellite image of Miami",
    start: "2024-05",
    url: "https://storymaps.arcgis.com/stories/c37339df260245db84a82a8b5f7d7d01",
    tools: ["ArcGIS Online"],
    organization: "Florida Community Innovation",
    summary: "I created this Story Map about sea level rise in Miami.",
    blurb: "A story map about sea level rise in Miami.",
    tags: ["GIS", "Writing"],
    skills: ["ArcGIS Suite", "Writing"],
  },
  {
    slug: "miami-data-walk",
    name: "Outreach through Data Visualizations",
    kind: "led",
    image: "maps/Miami_Sea_Level_Rise",
    imageAlt: "Map of projected sea level rise in Miami-Dade County",
    start: "2024-05",
    url: "https://floridainnovation.org/2024/10/01/fci-students-illustrate-the-impacts-of-climate-gentrification-in-miami-via-a-data-walk-with-the-aim-of-driving-policy-change/",
    tools: ["ArcGIS Pro", "Writing"],
    organization: "Florida Community Innovation",
    summary:
      "By 2090, there will be 11.4% more land submerged below sea level in Miami-Dade County compared to 2020. Florida Community Innovation hosted an event in Miami where I shared this data visualization, and we held a dialogue about collaborative solutions.",
    blurb:
      "By 2090, 11.4% more of Miami-Dade will be below sea level. Shared at a community data walk.",
    tags: ["GIS", "Writing"],
    skills: ["ArcGIS Suite", "Writing"],
  },
  {
    slug: "inactive-voters",
    name: "Inactive Voters in Florida",
    kind: "led",
    image: "projects/story_voters",
    imageAlt: "Story map cover about inactive voters in Florida",
    start: "2024-01",
    end: "2024-05",
    url: "https://storymaps.arcgis.com/stories/c407fab46da74658a2429f264cd9ec01",
    tools: ["ArcGIS Online", "R"],
    organization: "Election Lab at the University of Florida",
    summary:
      "I created this Story Map about inactive voters based on our analysis of Florida voter files since 2016 and presented our research at the 2024 Election Science, Reform, and Administration Conference.",
    blurb:
      "A story map of inactive voters, from Florida voter files since 2016.",
    tags: ["GIS", "Writing"],
    skills: ["ArcGIS Suite", "R/RStudio", "Writing"],
  },
  {
    slug: "radar-rainfall",
    name: "Improving Rainfall Estimates from Radar Data with Machine Learning",
    kind: "led",
    image: "projects/poster_radar_qpe",
    imageAlt: "Research poster about estimating rainfall from radar data",
    start: "2024-06",
    end: "2024-08",
    url: "https://doi.org/10.1109/BigData62323.2024.10825069",
    tools: ["Python", "High-Performance Computing"],
    organization: "University of Maryland, Baltimore County",
    summary:
      "With a team of undergraduate students at this Research Experience for Undergraduates (REU) program at the University of Maryland, Baltimore County, we researched methods to apply symbolic regression, a type of machine learning, to estimate rainfall rate from radar data. We presented our poster at the 2024 American Geophysical Union Annual Meeting and our paper at the 2024 IEEE International Conference on Big Data.",
    blurb:
      "Symbolic regression to estimate rainfall from radar. Published at IEEE Big Data 2024.",
    tags: ["AI/ML"],
    skills: ["Python", "High-Performance Computing"],
  },
  {
    slug: "lightning-wildfires-2023",
    name: "Florida 2023 Lightning-Caused Wildfire Season",
    kind: "led",
    image: "projects/story_lightning",
    imageAlt: "Story map cover about lightning-caused wildfires in Florida",
    start: "2023-12",
    url: "https://storymaps.arcgis.com/stories/df47c927f1e642b8ae2bc4dcde8d8496",
    tools: ["QGIS", "ArcGIS Online"],
    organization: "Fire Neural Network",
    summary:
      "With Fire Neural Network, I wrote this ArcGIS Story Map to give an overview of lightning-caused wildfires that occurred in Florida in 2023.",
    blurb: "A story map of Florida's 2023 lightning-caused wildfires.",
    tags: ["GIS", "Writing"],
    skills: ["QGIS", "ArcGIS Suite", "Writing"],
  },
  {
    slug: "ice-shelf-bathymetry",
    name: "Estimating Bathymetry Below Ice Shelves",
    kind: "led",
    image: "projects/poster_map_ice_shelf_bathymetry",
    imageAlt:
      "Research poster with maps of the seafloor beneath Antarctic ice shelves",
    start: "2024-08",
    end: "2024-12",
    url: "https://github.com/via-zhang/map-cryo",
    tools: ["Python", "GitHub"],
    summary:
      "As part of a research-based class, we applied Markov Chain Monte Carlo gravity inversions using Python to quantify uncertainty in the seafloor beneath ice shelves in Antarctica, creating multiple, more realistic realizations of the bathymetry.",
    blurb:
      "Gravity inversions in Python to map the seafloor beneath Antarctic ice shelves.",
    tags: ["GIS"],
    skills: ["Python", "Git/GitHub"],
  },

  // Contributed projects
  {
    slug: "progress-tracker",
    name: "SkyTruth 30x30 Progress Tracker",
    kind: "contributed",
    image: "projects/progress_tracker",
    imageAlt: "Dashboard showing protected areas globally.",
    url: "https://skytruth.org/30x30",
    summary:
      "As a software engineer at SkyTruth, I configured a custom API that loads the stats shown on the Conservation Builder page and updated the stats panel to display protection coverage across different locations, protection levels, and habitats.",
    blurb:
      "Stats panel showing protection coverage by location, protection level, and habitat.",
    tags: ["Software"],
    skills: ["Git/GitHub", "CI/CD", "Docker", "Google Cloud", "FastAPI", "SQL"],
  },
  {
    slug: "geoplan-fgdl",
    name: "Florida Geographic Data Library",
    kind: "contributed",
    image: "projects/geoplan_fgdl",
    imageAlt:
      "Florida Geographic Data Library Explorer shows a map of Florida with three data layers: Florida Forever Acquisitions, Florida Forever BOT Projects, and Florida Managed Areas.",
    url: "https://fgdl.org/",
    summary:
      "Cleaned 20+ geospatial datasets for public access, following QA/QC principles with clear metadata.",
    blurb:
      "Cleaned 20+ Florida datasets for public access, with clear metadata.",
    tags: ["GIS"],
  },
  {
    slug: "trubel-data-hub",
    name: "Geospatial Data Hub",
    kind: "contributed",
    image: "projects/trubel_data_hub",
    imageAlt: "Screenshot of the trubel&co geospatial data hub",
    start: "2025-06",
    end: "2025-08",
    url: "https://data.trubel.co/",
    tools: ["Airtable", "ArcGIS"],
    organization: "trubel&co",
    summary:
      "As an intern at trubel&co, I helped curate a geospatial data hub, used by teachers for class activities.",
    blurb: "A curated geospatial data hub that teachers use in class.",
    tags: ["GIS"],
    skills: ["ArcGIS Suite"],
  },
  {
    slug: "fnn-dashboard",
    name: "Wildfire Awareness Dashboard",
    kind: "contributed",
    image: "projects/fnn_dashboard_ex",
    imageAlt:
      "Dashboard showing fire icons and burned area boundaries on a map.",
    url: "https://fireneuralnetwork.com/fire-agency",
    summary:
      "As a GIS analyst at FNN, contributed to interactive dashboards (example shown) used by fire agencies to analyze fire risks, driven by environmental data.",
    blurb:
      "Dashboards that help fire agencies analyze fire risk from environmental data.",
    tags: ["GIS"],
  },
]);
