"use client";

import { useLocale } from "next-intl";
import { Fragment } from "react";

import type { Locale, MenuCategory } from "@/content/types";
import { cn } from "@/lib/cn";

const copy: Record<Locale, { label: string }> = {
  de: { label: "Menükategorien" },
  en: { label: "Menu categories" },
  vi: { label: "Danh mục thực đơn" },
};

/** Sticky category chips for the active tab; anchors jump to each section. */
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
      className="scrollbar-none mt-3 flex gap-2 gap-y-2 overflow-x-auto lg:flex-wrap lg:overflow-visible"
    >
      {categories.map((category, index) => {
        const active = category.id === activeId;
        const breakBefore = Math.ceil(categories.length / 2);

        return (
          <Fragment key={category.id}>
            {index === breakBefore ? (
              <span aria-hidden="true" className="hidden basis-full lg:block" />
            ) : null}
            <a
              href={`#cat-${category.id}`}
              onClick={() => onSelect(category.id)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-[0.74rem] font-medium whitespace-nowrap transition-colors",
                active
                  ? "border-ink bg-ink text-bg"
                  : "border-line bg-surface text-muted hover:border-ink hover:text-ink",
              )}
            >
              {category.name[locale]}
            </a>
          </Fragment>
        );
      })}
    </nav>
  );
}
