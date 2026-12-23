import type { PublicCategory } from "@/lib/api/types";
import { getBranchList } from "@/lib/branches";
import { catalogFacts, catalogPath, QUICK_SERVICE } from "@/lib/catalog-pages";
import { SERVICE_PAGE_IDS, servicePath } from "@/lib/service-pages";

/** The address (without the language) of every page search engines should list, the most useful first. */
export function indexedPaths(categories: readonly PublicCategory[]): string[] {
  const listed = categories.filter((c) => catalogFacts(c).indexed);
  return [
    "",
    "/products",
    ...listed.map(catalogPath),
    `/products/${QUICK_SERVICE}`,
    "/services",
    ...SERVICE_PAGE_IDS.map(servicePath),
    "/packages",
    "/branches",
    ...getBranchList("en").map((b) => `/branches/${b.slug}`),
    "/about",
    "/privacy",
    "/terms",
    "/refund-policy",
  ];
}
