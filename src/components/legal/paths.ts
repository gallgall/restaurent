import { routing } from "@/i18n/routing";
import type { Locale } from "@/content/types";

/**
 * Builds the localized menu URL from the shared routing table.
 * Kept local to the legal pages so the components stay testable without
 * next-intl's navigation runtime.
 */
export function menuHref(locale: Locale): string {
  const pathname = routing.pathnames["/speisekarte"];
  const path = typeof pathname === "string" ? pathname : pathname[locale];

  return locale === routing.defaultLocale ? path : `/${locale}${path}`;
}
