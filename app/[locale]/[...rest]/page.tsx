import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale, namespace: "NotFound" });
  return { title: t("title"), robots: { index: false } };
}

/** Any address no page answers to: the site's own "not found" page (../not-found.tsx), with a real 404. */
export default function UnknownPage() {
  notFound();
}
