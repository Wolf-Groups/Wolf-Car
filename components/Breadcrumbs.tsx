import { getLocale, getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { JsonLd } from "./JsonLd";
import { Link } from "@/i18n/navigation";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

/** Where the page sits, from the home page down, for visitors and (as structured data) for search engines. */
export async function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  const locale = await getLocale();
  const t = await getTranslations("Breadcrumbs");
  const all = [{ name: t("home"), path: "" }, ...crumbs];

  return (
    <>
      <nav aria-label={t("aria")} className="mb-3.5 text-[14px] font-semibold text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <Fragment key={c.path}>
              {i > 0 && (
                <li aria-hidden="true" className="opacity-60">
                  /
                </li>
              )}
              <li>
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-ink-2">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path || "/"} className="hover:text-ink hover:underline hover:underline-offset-4">
                    {c.name}
                  </Link>
                )}
              </li>
            </Fragment>
          ))}
        </ol>
      </nav>
      <JsonLd nodes={[breadcrumbSchema(all, locale)]} />
    </>
  );
}
