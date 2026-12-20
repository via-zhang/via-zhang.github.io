import { buildSearchIndex } from "@/lib/searchIndex";

// Written to search.json at build time; the search box loads it when first opened
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
