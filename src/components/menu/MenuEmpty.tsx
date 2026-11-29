"use client";

import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/content/types";

import { menuEmptyHint } from "./copy";

export function MenuEmpty() {
  const locale = useLocale() as Locale;
  const t = useTranslations("menu");

  return (
    <div role="status" className="py-20 text-center">
      <p className="font-display text-xl font-semibold text-ink">
        {t("noResults")}
      </p>
      <p className="mt-2 text-sm text-muted">{menuEmptyHint[locale]}</p>
    </div>
  );
}
