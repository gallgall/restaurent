"use client";

import { useLocale, useTranslations } from "next-intl";

import type { Locale, MenuCategory, MenuItem } from "@/content/types";

import { MenuItemRow } from "./MenuItemRow";

const copy: Record<Locale, { hint: string }> = {
  de: { hint: "Versuchen Sie einen anderen Suchbegriff." },
  en: { hint: "Try a different search term." },
  vi: { hint: "Thử từ khóa khác." },
};

/** Category sections with list rows; empty categories and no-results states. */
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
      <div
        role="status"
        className="rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center"
      >
        <p className="font-display text-xl font-semibold text-ink">
          {t("noResults")}
        </p>
        <p className="mt-2 text-sm text-muted">{copy[locale].hint}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-12 sm:gap-14">
      {groups.map(({ category, items: categoryItems }) => {
        const headingId = `cat-${category.id}-title`;

        return (
          <section
            key={category.id}
            id={`cat-${category.id}`}
            aria-labelledby={headingId}
            className="scroll-mt-36"
          >
            <div className="flex items-end justify-between gap-3 border-b border-line pb-3">
              <h2
                id={headingId}
                className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl"
              >
                {category.name[locale]}
              </h2>
            </div>

            <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
              {categoryItems.map((item) => (
                <li
                  key={item.id}
                  className="border-b border-line last:border-b-0"
                >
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
