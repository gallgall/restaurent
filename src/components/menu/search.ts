import type { Locale, MenuItem } from "@/content/types";

/**
 * Normalizes a search query/dish name for case- and diacritic-insensitive
 * matching. Vietnamese đ/Đ become d, combining marks are stripped, and German ß
 * becomes ss. Search itself stays client-side and lightweight.
 */
export function normalizeMenuText(value: string): string {
  return value
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/ß/g, "ss")
    .replace(/\s+/g, " ")
    .trim();
}

/** Filters menu items by localized dish name. Empty queries match everything. */
export function filterMenuItemsByName(
  items: MenuItem[],
  query: string,
  locale: Locale,
): MenuItem[] {
  const normalizedQuery = normalizeMenuText(query);

  if (!normalizedQuery) {
    return items;
  }

  return items.filter((item) =>
    normalizeMenuText(item.name[locale]).includes(normalizedQuery),
  );
}
