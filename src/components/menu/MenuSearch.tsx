"use client";

import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/content/types";

const copy: Record<Locale, { count: (count: number) => string }> = {
  de: { count: (count) => `${count} ${count === 1 ? "Gericht" : "Gerichte"}` },
  en: { count: (count) => `${count} ${count === 1 ? "dish" : "dishes"}` },
  vi: { count: (count) => `${count} món` },
};

/** Dish-name search with a live result count. */
export function MenuSearch({
  value,
  onChange,
  count,
}: {
  value: string;
  onChange: (value: string) => void;
  count: number;
}) {
  const t = useTranslations("menu");
  const locale = useLocale() as Locale;

  return (
    <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <div className="relative w-full sm:max-w-sm">
        <label htmlFor="menu-search" className="sr-only">
          {t("search")}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
        />
        <input
          id="menu-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t("search")}
          autoComplete="off"
          className="h-11 w-full rounded-full border border-line bg-bg pr-4 pl-10 text-sm text-ink transition-colors placeholder:text-muted hover:border-accent/60 focus:border-accent"
        />
      </div>
      <p
        aria-live="polite"
        className="text-xs font-medium tracking-wide text-muted"
      >
        {copy[locale].count(count)}
      </p>
    </div>
  );
}
