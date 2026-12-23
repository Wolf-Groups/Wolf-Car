import type { PublicCategory } from "@/lib/api/types";
import { catalogName } from "@/lib/catalog-pages";

/** The name to show for a car model or product line, the same everywhere on the website. */
export function categoryName(category: Pick<PublicCategory, "name" | "nameEn">, locale: string): string {
  return catalogName(category, locale);
}
