import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getServicePage, SERVICE_PAGE_IDS, servicePath, type ServicePageId } from "@/lib/service-pages";

/** The services as cards, each a way to its page. */
export async function ServiceCards({ locale, except, only }: { locale: Locale; except?: ServicePageId; only?: readonly ServicePageId[] }) {
  const t = await getTranslations("ServicePages");
  const ids = (only ?? SERVICE_PAGE_IDS).filter((id) => id !== except);
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {ids.map((id) => {
        const copy = getServicePage(locale, id);
        return (
          <li key={id}>
            <Link
              href={servicePath(id)}
              className="group flex h-full flex-col rounded-[var(--radius-brand-lg)] border border-line bg-surface p-5 transition-colors hover:border-accent"
            >
              <b className="text-[18px] leading-[1.4] font-extrabold">{copy.name}</b>
              <span className="mt-1 mb-3 text-[15px] text-ink-2">{copy.blurb}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink">
                {t("details")}
                <ArrowUpRight className="size-[18px] rtl:-scale-x-100" strokeWidth={2.2} aria-hidden="true" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
