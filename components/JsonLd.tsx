import type { SchemaNode } from "@/lib/schema";

/** Structured data for search engines, in the page's own HTML. */
export function JsonLd({ nodes }: { nodes: readonly SchemaNode[] }) {
  return (
    <script
      type="application/ld+json"
      // a "<" in a product's name must not be able to close the script
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c") }}
    />
  );
}
