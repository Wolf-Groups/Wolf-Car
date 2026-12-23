import type { MetadataRoute } from "next";
import { SITE_URL, siteUrl } from "@/lib/site";

/**
 * Every crawler is welcome, the AI assistants' ones too (GPTBot, ClaudeBot,
 * PerplexityBot…): they can only recommend what they can read. Only the API is
 * closed, apart from the product photos it serves. Staff, account and checkout
 * pages are not listed here: they carry a noindex header, which a crawler that
 * is kept out would never see.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/api/uploads/"], disallow: "/api/" },
    sitemap: siteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
