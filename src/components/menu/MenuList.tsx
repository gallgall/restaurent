"use client";

import { useLocale, useTranslations } from "next-intl";

import type { Locale, MenuCategory, MenuItem } from "@/content/types";

import { MenuItemRow } from "./MenuItemRow";

const copy: Record<Locale, { hint: string }> = {
  de: { hint: "Versuchen Sie einen anderen Suchbegriff." },
  en: { hint: "Try a different search term." },
  vi: { hint: "Thử từ khóa khác." },
};

/** Category sections with flat editorial rows; empty categories and no-results states. */
export function MenuList({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("menu");

  const groups = categories
    .map((category) => ({
      category,
      items: items.filter((item) => item.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);

  if (groups.length === 0) {
    return (
      <div role="status" className="py-20 text-center">
        <p className="font-display text-xl font-semibold text-ink">
          {t("noResults")}
        </p>
        <p className="mt-2 text-sm text-muted">{copy[locale].hint}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-14 sm:gap-16">
      {groups.map(({ category, items: categoryItems }) => {
        const headingId = `cat-${category.id}-title`;

        return (
          <section
            key={category.id}
            id={`cat-${category.id}`}
            aria-labelledby={headingId}
            className="scroll-mt-72 lg:scroll-mt-60"
          >
            <div className="border-b border-line pb-3">
              <h2
                id={headingId}
                className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl"
              >
                {category.name[locale]}
              </h2>
            </div>

            <ul className="mt-1 divide-y divide-line">
              {categoryItems.map((item) => (
                <li key={item.id}>
                  <MenuItemRow item={item} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
