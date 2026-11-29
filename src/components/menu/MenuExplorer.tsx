"use client";

import { useLocale } from "next-intl";
import { useMemo, useState, type ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import type { Locale, MenuCategory, MenuItem } from "@/content/types";

import { MenuCategoryNav } from "./MenuCategoryNav";
import { MenuList } from "./MenuList";
import { MenuSearch } from "./MenuSearch";
import { MenuTabs, type MenuTab } from "./MenuTabs";
import { filterMenuItemsByName } from "./search";

/**
 * Client-side menu explorer: sushi-first tabs, category chips, dish-name search
 * with a live count, and variant-aware rows. The content arrays are passed from
 * the server page so the source of truth stays in `src/content`.
 */
export function MenuExplorer({
  sushiCategories,
  sushiMenu,
  kitchenCategories,
  kitchenMenu,
  allergensLink,
}: {
  sushiCategories: MenuCategory[];
  sushiMenu: MenuItem[];
  kitchenCategories: MenuCategory[];
  kitchenMenu: MenuItem[];
  allergensLink?: ReactNode;
}) {
  const locale = useLocale() as Locale;
  const [tab, setTab] = useState<MenuTab>("sushi");
  const [query, setQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const activeCategories =
    tab === "sushi" ? sushiCategories : kitchenCategories;
  const activeItems = tab === "sushi" ? sushiMenu : kitchenMenu;

  const visibleItems = useMemo(
    () => filterMenuItemsByName(activeItems, query, locale),
    [activeItems, locale, query],
  );

  const visibleCategories = useMemo(() => {
    const categoryIdsWithMatches = new Set(
      visibleItems.map((item) => item.categoryId),
    );

    return activeCategories.filter((category) =>
      categoryIdsWithMatches.has(category.id),
    );
  }, [activeCategories, visibleItems]);

  const activeId = visibleCategories.some(
    (category) => category.id === activeCategoryId,
  )
    ? activeCategoryId
    : (visibleCategories[0]?.id ?? null);

  function changeTab(nextTab: MenuTab) {
    setTab(nextTab);
    setActiveCategoryId(null);
  }

  function changeQuery(nextQuery: string) {
    setQuery(nextQuery);
  }

  return (
    <div>
      <div className="sticky top-[78px] z-30 border-b border-line bg-bg/95 backdrop-blur">
        <Container className="py-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <MenuTabs value={tab} onChange={changeTab} />
            <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:flex-1 lg:justify-end lg:gap-6">
              <div className="w-full sm:max-w-sm">
                <MenuSearch
                  value={query}
                  onChange={changeQuery}
                  count={visibleItems.length}
                />
              </div>
              {allergensLink ? (
                <div className="shrink-0">{allergensLink}</div>
              ) : null}
            </div>
          </div>

          <MenuCategoryNav
            categories={visibleCategories}
            activeId={activeId}
            onSelect={setActiveCategoryId}
          />
        </Container>
      </div>

      <Container className="py-10 sm:py-12">
        {(["sushi", "kitchen"] as const).map((panelTab) => (
          <div
            key={panelTab}
            role="tabpanel"
            id={`menu-panel-${panelTab}`}
            aria-labelledby={`menu-tab-${panelTab}`}
            tabIndex={0}
            hidden={tab !== panelTab}
          >
            {tab === panelTab ? (
              <MenuList categories={visibleCategories} items={visibleItems} />
            ) : null}
          </div>
        ))}
      </Container>
    </div>
  );
}
