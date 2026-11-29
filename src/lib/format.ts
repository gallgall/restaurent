export type SupportedLocale = "de" | "en" | "vi";

const localeMap: Record<SupportedLocale, string> = {
  de: "de-DE",
  en: "en-IE",
  vi: "vi-VN",
};

/**
 * Formats integer cents as a currency string. Prices are stored in cents to
 * avoid floating-point drift; this helper is presentation-only.
 */
export function formatPriceCents(
  cents: number,
  locale: SupportedLocale = "de",
): string {
  return new Intl.NumberFormat(localeMap[locale], {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}
