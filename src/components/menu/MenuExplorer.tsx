"use client";

import { useLocale } from "next-intl";
import { useMemo, useState } from "react";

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
}: {
  sushiCategories: MenuCategory[];
  sushiMenu: MenuItem[];
  kitchenCategories: MenuCategory[];
  kitchenMenu: MenuItem[];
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
      <div className="border-b border-line bg-surface/60">
        <Container className="flex flex-col gap-4 py-5 sm:py-6">
          <MenuTabs value={tab} onChange={changeTab} />
          <MenuSearch value={query} onChange={changeQuery} count={visibleItems.length} />
        </Container>
      </div>

      <MenuCategoryNav
        categories={visibleCategories}
        activeId={activeId}
        onSelect={setActiveCategoryId}
      />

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
