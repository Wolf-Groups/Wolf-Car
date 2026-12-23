/** The public address of the website, with no trailing slash. Canonical links, the sitemap and structured data are built from it. */
export const SITE_URL = "https://wolfcar.qa";

/** An absolute address on the website: siteUrl("/ar/products") */
export const siteUrl = (path: string): string => `${SITE_URL}${path}`;
