"use client";

import { useLocale, useTranslations } from "next-intl";

import { additiveByCode, allergenByCode } from "@/content/allergens";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";

import { allergenLegendPath } from "./locale-paths";

/**
 * Renders the allergen/additive codes for an item. Codes are decoded through the
 * shared A–N / 1–13 legend and link to the localized allergen page. Items with
 * no codes never render an empty label: the caller must pass the selected
 * variant's codes or an empty array, which produces the "auf Anfrage" fallback.
 */
export function AllergenCodes({
  codes,
  className,
}: {
  codes: string[];
  className?: string;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("menu");

  if (codes.length === 0) {
    return (
      <p className={cn("text-[11px] leading-5 text-muted", className)}>
        {t("onRequest")}
      </p>
    );
  }

  const decoded = codes.map((code) => {
    const entry = allergenByCode.get(code) ?? additiveByCode.get(code);
    return { code, label: entry ? entry.label[locale] : code };
  });

  const legendHref = allergenLegendPath(locale);

  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-2 text-[11px] leading-5 text-muted",
        className,
      )}
    >
      <a
        href={legendHref}
        title={t("allergens")}
        className="inline-flex flex-wrap items-center gap-1 rounded-full"
      >
        <span className="sr-only">{t("allergens")}: </span>
        {decoded.map(({ code, label }) => (
          <abbr
            key={code}
            title={`${code} – ${label}`}
            className="inline-flex min-w-5 items-center justify-center rounded border border-line bg-bg px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted no-underline transition-colors hover:border-accent hover:text-accent"
          >
            {code}
          </abbr>
        ))}
        <span className="sr-only">
          {" – "}
          {decoded
            .map(({ code, label }) => `${code} ${label}`)
            .join(", ")}
        </span>
      </a>
    </p>
  );
}
