import { readMdxFolder } from "./mdx";
import { projectArticleSchema } from "./schema";

// Articles for projects hosted on this site, at /projects/<slug>/.
// Each file is named after its project's slug.
export const projectArticles = readMdxFolder("projects", projectArticleSchema);
