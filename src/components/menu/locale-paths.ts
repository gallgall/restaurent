import type { Locale } from "@/content/types";
import { routing } from "@/i18n/routing";

/**
 * Localized URL for the allergen legend. Uses the same routing config and
 * `localePrefix: "as-needed"` rule as next-intl, without importing the client
 * navigation helpers (which pull in `next/navigation`).
 */
export function allergenLegendPath(locale: Locale): string {
  const pathname = routing.pathnames["/allergene"];
  const path = typeof pathname === "string" ? pathname : pathname[locale];
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;

  return `${prefix}${path}`;
}
