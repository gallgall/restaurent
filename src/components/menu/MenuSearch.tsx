"use client";

import { Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, type RefObject } from "react";

import type { Locale } from "@/content/types";

const copy: Record<Locale, { count: (count: number) => string }> = {
  de: { count: (count) => `${count} ${count === 1 ? "Gericht" : "Gerichte"}` },
  en: { count: (count) => `${count} ${count === 1 ? "dish" : "dishes"}` },
  vi: { count: (count) => `${count} món` },
};

/** Collapsed magnifier search; the input only exists while open. */
export function MenuSearch({
  open,
  onOpen,
  onClose,
  value,
  onChange,
  count,
  triggerRef,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  value: string;
  onChange: (value: string) => void;
  count: number;
  triggerRef: RefObject<HTMLButtonElement | null>;
}) {
  const t = useTranslations("menu");
  const locale = useLocale() as Locale;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={onOpen}
        aria-label={t("search")}
        aria-expanded={false}
        aria-controls="menu-search"
        className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <Search size={17} aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
      <div className="relative min-w-0 flex-1">
        <label htmlFor="menu-search" className="sr-only">
          {t("search")}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
        />
        <input
          ref={inputRef}
          id="menu-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") onClose();
          }}
          placeholder={t("search")}
          autoComplete="off"
          className="menu-search-input h-10 w-full rounded-[var(--radius)] border border-line bg-surface pr-4 pl-10 text-sm text-ink transition-colors placeholder:text-muted hover:border-muted focus:border-muted"
        />
      </div>
      <p
        aria-live="polite"
        className="shrink-0 text-xs font-medium tracking-wide text-muted"
      >
        {copy[locale].count(count)}
      </p>
      <button
        type="button"
        aria-label={t("closeSearch")}
        onClick={onClose}
        className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <X size={17} aria-hidden="true" />
      </button>
    </div>
  );
}
