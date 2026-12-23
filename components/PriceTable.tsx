import { getLocale, getTranslations } from "next-intl/server";
import { formatAmount } from "@/lib/format";
import type { PriceTableData } from "@/lib/service-prices";

/** Prices in QAR: services down, packages or films across (or one price column). */
export async function PriceTable({ caption, first, data }: { caption: string; first: string; data: PriceTableData }) {
  const locale = await getLocale();
  const t = await getTranslations("ServicePages");
  const columns = data.columns.length ? data.columns : [t("price")];

  return (
    <div className="overflow-x-auto rounded-[var(--radius-brand-lg)] border border-line bg-surface">
      <table className="w-full border-collapse text-[15px]">
        <caption className="bg-charcoal px-4 py-3 text-start text-[15px] font-extrabold text-white">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-[13px] text-muted">
            <th scope="col" className="px-4 py-2.5 text-start font-bold">
              {first}
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-2 py-2.5 text-center font-bold sm:px-4">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((r) => (
            <tr key={r.name} className="border-b border-line last:border-0">
              <th scope="row" className="px-4 py-3 text-start leading-snug font-semibold">
                {r.name}
              </th>
              {r.cells.map((price, i) => (
                <td key={columns[i]} className="px-2 py-3 text-center font-extrabold tabular-nums sm:px-4">
                  {price === null ? "-" : formatAmount(price, locale)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
