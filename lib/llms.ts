import type { PublicCategory } from "@/lib/api/types";
import { getBranches, prettyTel } from "@/lib/branches";
import { catalogFacts, catalogFullName, catalogName, catalogPath } from "@/lib/catalog-pages";
import { SOCIAL, WOLFOS } from "@/lib/content";
import { fillCopy, type ServicePageData } from "@/lib/service-page-data";
import { getServicePage, SERVICE_PAGE_IDS, servicePath } from "@/lib/service-pages";
import { siteUrl } from "@/lib/site";

/**
 * /llms.txt: the business in one plain page for AI assistants (llmstxt.org).
 * The facts are the website's own, with today's prices and models.
 */
export function llmsText(categories: readonly PublicCategory[], data: ServicePageData): string {
  const { binomran, gharrafa } = getBranches("en");
  const listed = categories.filter((c) => catalogFacts(c).indexed);
  const models = listed.filter((c) => catalogFacts(c).kind === "car");
  const lines = listed.filter((c) => catalogFacts(c).kind === "line");
  const link = (c: PublicCategory) => {
    const ar = catalogName(c, "ar");
    const en = catalogFullName(c, "en");
    return `- [${en}${ar === en ? "" : ` (${ar})`}](${siteUrl(`/en${catalogPath(c)}`)}): ${c.count} products with prices`;
  };

  return `# Wolf Car (وولف كار)

> Wolf Car (وولف كار لخدمات السيارات) is a car accessories, parts and service company in Qatar with two branches, Bin Omran (Doha) and Al Gharrafa (Al Rayyan). It specializes in Chinese cars (BYD Leopard, Jetour, GWM Tank, Haval, ROX, Lynk & Co, iCAR, Denza, Xiaomi) and serves every make. It is part of Wolf Group. Prices are in Qatari riyals (QAR). Every page exists in Arabic (/ar) and English (/en).

## Branches

- [Bin Omran](${siteUrl(`/en/branches/${binomran.slug}`)}): every service, including PPF and window tinting. Phone and WhatsApp +974 ${prettyTel(binomran.tel)}. Map: ${binomran.listing}
- [Al Gharrafa](${siteUrl(`/en/branches/${gharrafa.slug}`)}): Al Gharrafa Souq, next to Wolf Store. Accessories, parts, fitting, programming and maintenance. Phone and WhatsApp +974 ${prettyTel(gharrafa.tel)}. Map: ${gharrafa.listing}
- Opening hours of both: Saturday to Thursday 10 AM to 11 PM, Friday 4 PM to 11 PM.

## Services

${SERVICE_PAGE_IDS.map((id) => {
  const copy = getServicePage("en", id);
  return `- [${copy.name}](${siteUrl(`/en${servicePath(id)}`)}): ${fillCopy(copy, data.figures).lead}`;
}).join("\n")}
- [Packages](${siteUrl("/en/packages")}): the full price list of PPF, tint, ceramic and polish, to order online.

## Accessories and parts by car model

${models.map(link).join("\n")}

## Other product lines

${lines.map(link).join("\n")}

## Good to know

- Payment in installments with PayLater: 4 installments for orders from 300 to 5,999 QAR, 6 from 6,000 to 9,999 QAR, 12 from 10,000 QAR.
- Home service covers accessory fitting, tinting and programming; the fee depends on the area. PPF is fitted at the Bin Omran workshop only.
- Towing to a Wolf Car branch is free on bills over 1,000 QAR.
- WolfOS (تطبيق الذيب) is Wolf Car's own app for Chinese cars (BYD Leopard, Jetour, Denza and more): ${WOLFOS.site("en")}

## Contact

- Website: ${siteUrl("/en")}
- Email: ${SOCIAL.email}
- Instagram: ${SOCIAL.instagram}
- TikTok: ${SOCIAL.tiktok}
`;
}
