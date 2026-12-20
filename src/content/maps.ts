import { mapSchema, parseList } from "./schema";

// Map Gallery entries
export const maps = parseList(mapSchema, [
  // Environment
  {
    slug: "florida-rivers",
    title: "Florida Rivers",
    themes: ["Environment"],
    media: "maps/fl_rem_cartographic",
    alt: "Relative elevation maps of three rivers in Florida",
    description:
      "Maps of river Relative Elevation Models (REM) for three rivers in Florida, processed using the Python [RiverREM](https://github.com/OpenTopography/RiverREM) package with data from [NOAA](https://coast.noaa.gov/slrdata/DEMs/FL/index.html) and visualized using ArcGIS Pro.",
    tools: ["Python (RiverREM)", "ArcGIS Pro"],
  },
  {
    slug: "hobet-mine-timelapse",
    title: "Satellite Timelapse of Mining: Hobet Mine",
    themes: ["Environment"],
    media: "maps/hobet_1985_2025_overlay",
    alt: "Timelapse of satellite images of a mined site, showing more land being mined over time",
    description:
      "Timelapse showing 40 years of landscape change at a mine in West Virginia, shared on SkyTruth's website and social media posts.",
  },
  {
    slug: "ruffner-mine-timelapse",
    title: "Satellite Timelapse of Mining: Ruffner Mine",
    themes: ["Environment"],
    media: "maps/ruffner_1985_2025_overlay",
    alt: "Timelapse of satellite images of a mined site, showing more land being mined over time",
    description:
      "Timelapse showing 40 years of landscape change at a mine in West Virginia, shared on SkyTruth's website and social media posts.",
  },
  {
    slug: "sea-surface-temperature",
    title: "Sea Surface Temperature",
    themes: ["Environment"],
    media: "maps/nasa_sst_2025",
    alt: "Timelapse of global sea surface temperature",
    description:
      "Visualization of sea surface temperature data from [NASA](https://www.earthdata.nasa.gov/data/catalog/pocloud-mur-jpl-l4-glob-v4.1-4.1) for 2025, data extracted with Python.",
    tools: ["Python"],
  },
  {
    slug: "typhoon-halong",
    title: "Typhoon Halong",
    themes: ["Environment"],
    media: "maps/typhoon_halong",
    alt: "Dashboard showing cellular coverage in Alaska",
    description:
      "With Team Rubicon, I created this dashboard showing cell coverage in Alaska, as part of a larger [ArcGIS Hub site](https://geo-teamrubiconusa.hub.arcgis.com/), to support planning and field coordination during the response to Typhoon Halong in Alaska.",
    tools: ["ArcGIS Online"],
  },
  {
    slug: "hurricane-melissa",
    title: "Hurricane Melissa",
    themes: ["Environment"],
    media: "maps/hurricane_melissa",
    alt: "Map with arrows from across the U.S. pointing to Jamaica, showing where volunteers traveled",
    description:
      "With Team Rubicon, I created maps for this published [story map](https://arcg.is/0OXrfS) showing where Team Rubicon volunteers traveled to support disaster response in impacted regions.",
    tools: ["ArcGIS Pro"],
  },
  {
    slug: "wildfires-dashboard",
    title: "Fires",
    themes: ["Environment"],
    media: "maps/dashboard_fires",
    alt: "Dashboard of wildfire incidents across the U.S.",
    description:
      "This [dashboard](https://experience.arcgis.com/experience/b66cb0a7b68f4e3cab71fcaa58744a31) visualizes [data](https://www.arcgis.com/home/item.html?id=405814902c9e411cb4384c49d694e82b) about wildfire incidents from the Wildland Fire Interagency Geospatial Services (WFIGS) Group.",
    tools: ["ArcGIS Online"],
  },
  {
    slug: "miami-sea-level-rise",
    title: "Sea Level Rise",
    themes: ["Environment"],
    media: "maps/Miami_Sea_Level_Rise",
    alt: "Map of projected sea level rise in Miami-Dade County",
    description:
      "Sea level rise in Miami-Dade County using [NOAA](https://www.arcgis.com/home/item.html?id=dfaa88995dcc487594185286c63fc82c) data, visualized using ArcGIS Pro.",
    tools: ["ArcGIS Pro"],
  },

  // Demographic
  {
    slug: "air-pollution-dashboard",
    title: "Air Pollution",
    themes: ["Demographic"],
    media: "maps/dashboard_air_pollution",
    alt: "Dashboard of air pollution across the U.S.",
    description:
      "This [dashboard](https://experience.arcgis.com/experience/72947b3722b0478fa3dc69648c4a7eee/) visualizes [county-level particulate matter data](https://www.countyhealthrankings.org/) across the U.S., made in collaboration with another student.",
    tools: ["ArcGIS Online"],
  },
  {
    slug: "geographic-mobility",
    title: "Geographic Mobility Map",
    themes: ["Demographic"],
    media: "maps/map_party_affiliation",
    alt: "Maps of the party affiliation of voters who moved to Florida, every two years from 2012 to 2022",
    description:
      "This series of maps from 2012 to 2022 visualizes how the political party affiliation of voters who moved to Florida from other states changed over the years. I wrote a script to clean voter file data for multiple years, aggregated statistics by state with R, and created the maps with ArcGIS Pro. This map is published in a paper in the Political Science Quarterly: [McKee et al., 2025](https://doi.org/10.1093/psquar/qqaf107).",
    tools: ["R", "ArcGIS Pro"],
  },

  // Art
  {
    slug: "over-the-years",
    title: "Over the Years",
    themes: ["Art"],
    media: "maps/Over_the_Years",
    alt: "Digital self portrait overlaid with colored lines showing sea level rise and a timelapse of flooding over a satellite image",
    description:
      "Reflecting on my background living in South Florida and my passion for geography and data, I created Over the Years, a digital artwork featuring a timelapse of flooding from sea level rise and a graph of changing sea levels over time. As part of the Climate Storytelling 2075 Anthology, this artwork was exhibited in fall 2025 at the Queens Council on the Arts in partnership with Ofrenda Fest in Queens, New York.",
    tools: ["ArcGIS Pro", "Python (ArcPy)"],
    link: {
      label: "Digital anthology",
      url: "https://climatefutures.art/over-the-years",
    },
  },
  {
    slug: "coalescence",
    title: "Coalescence",
    themes: ["Art"],
    media: "maps/coalescence_full",
    alt: "Portrait in black overlapping a river visualization from dark navy to icy blue",
    description:
      "The artwork, titled “Coalescence” (the process of coming together to form a larger whole), includes a self portrait paired with a visualization of Apalachicola River in Florida, with data from the NOAA Office for Coastal Management. This artwork was featured in the Chengyu for Change zine with a workshop about environmental futures hosted at the Miami Beach Regional Library.",
    tools: ["Python", "ArcGIS Pro"],
  },
]);
