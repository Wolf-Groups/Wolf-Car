import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink, buttonClass } from "./Button";
import { Icon } from "./Icon";
import { Link } from "@/i18n/navigation";
import { type BranchId, getBranches, waLink } from "@/lib/branches";

/**
 * WhatsApp for the branches that do the work, and the booking form. Plain
 * links: the branch is in the label, so nobody writes to the one that does not
 * offer the service, and SiteAnalytics counts the press.
 */
export async function BranchActions({ branches, message, tone = "dark" }: { branches: readonly BranchId[]; message: string; tone?: "dark" | "light" }) {
  const locale = await getLocale();
  const t = await getTranslations("ServicePages");
  const all = getBranches(locale);
  const onDark = "border-white/25! text-white! hover:border-white!";

  return (
    <div className="flex flex-wrap gap-2.5">
      {branches.map((id, i) => (
        <ButtonLink
          key={id}
          variant={i === 0 ? "primary" : "outline"}
          href={waLink(locale, id, message)}
          target="_blank"
          rel="noopener"
          className={i > 0 && tone === "dark" ? onDark : ""}
        >
          <Icon name="wa" className="size-5" />
          {branches.length > 1 ? t("whatsappBranch", { branch: all[id].short }) : t("whatsapp")}
        </ButtonLink>
      ))}
      <Link href="/#book" className={buttonClass("outline", "md", tone === "dark" ? onDark : "")}>
        {t("book")}
      </Link>
    </div>
  );
}
