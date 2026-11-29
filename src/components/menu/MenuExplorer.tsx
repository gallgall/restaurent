"use client";

import { useLocale } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import type { Locale, MenuCategory, MenuItem } from "@/content/types";

import { menuSectionsCopy } from "./copy";
import { MenuCategoryNav } from "./MenuCategoryNav";
import { MenuEmpty } from "./MenuEmpty";
import { MenuHero } from "./MenuHero";
import { MenuList } from "./MenuList";
import { MenuSearch } from "./MenuSearch";
import { filterMenuItemsByName } from "./search";

function categoriesWithMatches(
  categories: MenuCategory[],
  items: MenuItem[],
) {
  const categoryIds = new Set(items.map((item) => item.categoryId));
  return categories.filter((category) => categoryIds.has(category.id));
}

/**
 * Continuous menu explorer: one global search, a flat emoji category rail and
 * two sections (Sushi, Vietnamese Kitchen), each with its own hero. Content
 * arrays come from the server page so `src/content` stays the source of truth.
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
  const copy = menuSectionsCopy[locale];
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const focusTriggerOnClose = useRef(false);

  const visibleSushiItems = useMemo(
    () => filterMenuItemsByName(sushiMenu, query, locale),
    [sushiMenu, locale, query],
  );
  const visibleKitchenItems = useMemo(
    () => filterMenuItemsByName(kitchenMenu, query, locale),
    [kitchenMenu, locale, query],
  );
  const visibleSushiCategories = useMemo(
    () => categoriesWithMatches(sushiCategories, visibleSushiItems),
    [sushiCategories, visibleSushiItems],
  );
  const visibleKitchenCategories = useMemo(
    () => categoriesWithMatches(kitchenCategories, visibleKitchenItems),
    [kitchenCategories, visibleKitchenItems],
  );

  const allVisibleCategories = [
    ...visibleSushiCategories,
    ...visibleKitchenCategories,
  ];
  const totalVisible = visibleSushiItems.length + visibleKitchenItems.length;
  const hasResults = totalVisible > 0;

  const activeId = allVisibleCategories.some(
    (category) => category.id === activeCategoryId,
  )
    ? activeCategoryId
    : (allVisibleCategories[0]?.id ?? null);

  function closeSearch() {
    focusTriggerOnClose.current = true;
    setSearchOpen(false);
    setQuery("");
    setActiveCategoryId(null);
  }

  useEffect(() => {
    if (searchOpen || !focusTriggerOnClose.current) return;

    focusTriggerOnClose.current = false;
    const timer = window.setTimeout(
      () => searchTriggerRef.current?.focus(),
      0,
    );
    return () => window.clearTimeout(timer);
  }, [searchOpen]);

  return (
    <div>
      <div
        id="menu-toolbar"
        className="sticky top-[78px] z-30 border-b border-line bg-bg/95 backdrop-blur"
      >
        <Container className="py-2">
          {searchOpen ? (
            <MenuSearch
              open
              onOpen={() => setSearchOpen(true)}
              onClose={closeSearch}
              value={query}
              onChange={setQuery}
              count={totalVisible}
              triggerRef={searchTriggerRef}
            />
          ) : (
            <div className="flex items-center gap-2">
              <MenuSearch
                open={false}
                onOpen={() => setSearchOpen(true)}
                onClose={closeSearch}
                value={query}
                onChange={setQuery}
                count={totalVisible}
                triggerRef={searchTriggerRef}
              />
              <MenuCategoryNav
                categories={allVisibleCategories}
                activeId={activeId}
                onSelect={setActiveCategoryId}
              />
            </div>
          )}
        </Container>
      </div>

      {visibleSushiItems.length > 0 ? (
        <>
          <MenuHero
            id="menu-sushi"
            copy={copy.sushi}
            count={sushiMenu.length}
            priority
          />
          <Container className="py-8 sm:py-10">
            <MenuList
              categories={visibleSushiCategories}
              items={visibleSushiItems}
            />
          </Container>
        </>
      ) : null}

      {visibleKitchenItems.length > 0 ? (
        <>
          <MenuHero
            id="menu-kitchen"
            copy={copy.kitchen}
            count={kitchenMenu.length}
          />
          <Container className="py-8 sm:py-10">
            <MenuList
              categories={visibleKitchenCategories}
              items={visibleKitchenItems}
            />
          </Container>
        </>
      ) : null}

      {!hasResults ? (
        <Container className="py-8">
          <MenuEmpty />
        </Container>
      ) : null}
    </div>
  );
}
