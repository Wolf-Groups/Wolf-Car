import { llmsText } from "@/lib/llms";
import { fetchPublicCategories } from "@/lib/public-catalog";
import { loadServicePageData } from "@/lib/service-page-data";

export async function GET(): Promise<Response> {
  const [categories, data] = await Promise.all([fetchPublicCategories(), loadServicePageData("en")]);
  return new Response(llmsText(categories ?? [], data), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
