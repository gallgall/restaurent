"use client";

import { Check, Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const names: Record<string, string> = {
  de: "Deutsch",
  en: "English",
  vi: "Tiếng Việt",
};

/** Compact language picker for the mobile header. */
export function MobileLocaleMenu() {
  const pathname = usePathname();
  const current = useLocale();
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (wrapper.current && !wrapper.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative sm:hidden">
      <button
        type="button"
        className="inline-grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"
        aria-label={t("language")}
        aria-expanded={open}
        aria-controls="mobile-locale-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <Languages size={18} aria-hidden="true" />
      </button>

      {open ? (
        <div
          id="mobile-locale-menu"
          role="group"
          aria-label={t("language")}
          className="absolute top-full right-0 z-50 mt-2 w-44 overflow-hidden rounded-[var(--radius)] border border-line bg-surface p-1 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)]"
        >
          {routing.locales.map((locale) => {
            const active = locale === current;

            return (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-[10px] px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-ink hover:bg-surface-2",
                )}
              >
                {names[locale] ?? locale.toUpperCase()}
                {active ? (
                  <Check size={14} aria-hidden="true" />
                ) : null}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
