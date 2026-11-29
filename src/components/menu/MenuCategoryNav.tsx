"use client";

import { useLocale } from "next-intl";

import type { Locale, MenuCategory } from "@/content/types";
import { cn } from "@/lib/cn";

import { categoryEmojis, fallbackCategoryEmoji } from "./copy";

const copy: Record<Locale, { label: string }> = {
  de: { label: "Menükategorien" },
  en: { label: "Menu categories" },
  vi: { label: "Danh mục thực đơn" },
};

/** Flat category chips; anchors jump to each category section. */
export function MenuCategoryNav({
  categories,
  activeId,
  onSelect,
}: {
  categories: MenuCategory[];
  activeId: string | null;
  onSelect: (categoryId: string) => void;
}) {
  const locale = useLocale() as Locale;

  return (
    <nav
      aria-label={copy[locale].label}
      className="scrollbar-none flex min-w-0 flex-1 gap-2 overflow-x-auto py-1"
    >
      {categories.map((category) => {
        const active = category.id === activeId;

        return (
          <a
            key={category.id}
            href={`#cat-${category.id}`}
            onClick={() => onSelect(category.id)}
            aria-current={active ? "true" : undefined}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.74rem] font-medium whitespace-nowrap transition-colors",
              active
                ? "border-ink bg-ink text-bg"
                : "border-line bg-surface text-muted hover:border-ink hover:text-ink",
            )}
          >
            <span aria-hidden="true" className="text-[0.8rem] leading-none">
              {categoryEmojis[category.id] ?? fallbackCategoryEmoji}
            </span>
            {category.name[locale]}
          </a>
        );
      })}
    </nav>
  );
}
