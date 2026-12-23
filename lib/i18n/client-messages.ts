import type { AbstractIntlMessages } from "next-intl";

/** Texts that only server components read: long, and no use to the browser, so they are not sent with every page. */
export const SERVER_ONLY = ["About", "BranchPages", "Breadcrumbs", "CarPage", "Legal", "NotFound", "ServicePages"] as const;

export function clientMessages(all: AbstractIntlMessages): AbstractIntlMessages {
  return Object.fromEntries(Object.entries(all).filter(([namespace]) => !(SERVER_ONLY as readonly string[]).includes(namespace)));
}
