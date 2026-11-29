"use client";

import { useLocale } from "next-intl";

import { Container } from "@/components/ui/Container";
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
      className="sticky top-[78px] z-20 border-b border-line bg-bg/95 backdrop-blur"
    >
      <Container className="scrollbar-none flex gap-2 overflow-x-auto py-3">
        {categories.map((category) => {
          const active = category.id === activeId;

          return (
            <a
              key={category.id}
              href={`#cat-${category.id}`}
              onClick={() => onSelect(category.id)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors",
                active
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-line bg-surface text-muted hover:border-accent hover:text-ink",
              )}
            >
              {category.name[locale]}
            </a>
          );
        })}
      </Container>
    </nav>
  );
}
