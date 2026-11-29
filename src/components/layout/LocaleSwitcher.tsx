"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const labels: Record<string, string> = { de: "DE", en: "EN", vi: "VI" };

export function LocaleSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const current = useLocale();
  const t = useTranslations("common");

  return (
    <nav aria-label={t("language")} className={cn("flex items-center gap-1", className)}>
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          aria-current={locale === current ? "page" : undefined}
          className={cn(
            "rounded-full px-2 py-1 text-[11px] font-semibold tracking-[0.08em] transition-colors",
            locale === current
              ? "bg-accent text-accent-ink"
              : "text-muted hover:text-ink",
          )}
        >
          {labels[locale]}
        </Link>
      ))}
    </nav>
  );
}
