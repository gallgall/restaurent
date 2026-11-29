# Continuous Two-Section Menu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

> **Execution note (2026-11-29):** Executed natively on `feat/phase-1-production`. The final review added a category-anchor offset regression test and a 360px hero-parity test (plus coverage assertions for the Review Focus items), so the executed suite reports 56/56 E2E. The 54/54 expectations below are the plan-time counts.

**Goal:** Replace the sushi/kitchen tab switch with one continuous menu: compact page head, uniform Sushi and Vietnamese Kitchen heroes, a sticky toolbar above the sushi hero with a collapsed search and a flat emoji chip rail, and global search.

**Architecture:** The menu page server component renders a compact page head (h1, slogan, allergen link) and passes the four content arrays to `MenuExplorer`. `MenuExplorer` owns query/search-open state, renders the sticky toolbar, then the two `MenuHero` + `MenuList` sections, hiding a section when it has no matches. `MenuSearch` collapses to a magnifier until opened; `MenuCategoryNav` becomes a single flat rail with per-category emoji from a static map.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, `next/image`, Vitest + Testing Library, Playwright + axe.

**Spec:** `docs/superpowers/specs/2026-11-29-menu-continuous-sections-design.md`

## Global Constraints

- No cuisine switch, no tablist, no `MenuTabs`; `getByRole("tab")` must return zero elements on the menu page.
- The menu is one continuous scroll: Sushi section first, Vietnamese Kitchen second.
- Page `h1` stays exactly the localized `menu.title` and must always render, even when search hides a section.
- Slogan replaces `menu.intro` with exactly:
  - DE `Frisch gerollt, frisch gekocht – jeden Tag.`
  - EN `Freshly rolled, freshly cooked — every day.`
  - VI `Cuộn tươi, nấu mới – mỗi ngày.`
- Allergen navigation is a text link in the page head; no icon-only “i”.
- No menu-page ticker.
- Toolbar sits above the sushi hero and is sticky under the 78px header.
- Search is collapsed by default: only a magnifier button until clicked. Open state shows input + live count + close; closing clears the query and restores chips/full list. Search input uses the neutral line border, never lime/accent.
- Category chips are one flat horizontal rail: no “Sushi”/“Kitchen” labels, no divider. Every category has an emoji from `categoryEmojis`; emoji is `aria-hidden`.
- Sushi and Kitchen heroes use the same component, height, padding, type scale, count and `Symbolbild` badge treatment.
- Keep all menu items, prices, variants, allergens, category anchors, links and reservation band.
- Reuse existing local images `signature-deluxe.jpg` and `pho.jpg`; no new assets/credits.
- Category headings stay `h2`; item names stay `h3`.

## Review Focus

1. A query with no matches shows exactly one empty state and the page h1 remains → Task 1 unit test.
2. The query “pho” hides the Sushi hero/list but keeps the Vietnamese Kitchen section → Task 1 unit test and Task 2 E2E.
3. Closing search clears the query, restores the flat chip rail and the full menu, and returns focus to the magnifier → Task 1 unit test.
4. Every category has an emoji and the rail has no group labels → Task 1 emoji test and flat-nav implementation.
5. Both heroes load in the production artifact and are labelled `Symbolbild` → Task 2 E2E `naturalWidth` test.
6. The sticky toolbar above the hero does not introduce horizontal overflow → existing 390/1440 E2E checks run in Task 2.

---

### Task 1: Menu copy, heroes, sections, collapsed search and flat chips

**Files:**
- Create: `src/components/menu/copy.ts`
- Create: `src/components/menu/MenuHero.tsx`
- Create: `src/components/menu/MenuEmpty.tsx`
- Modify: `src/components/menu/MenuExplorer.tsx`
- Modify: `src/components/menu/MenuSearch.tsx`
- Modify: `src/components/menu/MenuCategoryNav.tsx`
- Modify: `src/components/menu/MenuList.tsx`
- Delete: `src/components/menu/MenuTabs.tsx`
- Modify: `src/app/[locale]/speisekarte/page.tsx`
- Modify: `src/messages/de.json`, `src/messages/en.json`, `src/messages/vi.json`
- Test: `src/components/menu/menu.test.tsx`

**Interfaces:**
- Consumes: `sushiCategories`, `sushiMenu`, `mainCategories`, `mainMenu` from `@/content`.
- Produces:
  - `MenuSectionCopy` and `menuSectionsCopy: Record<Locale, { sushi: MenuSectionCopy; kitchen: MenuSectionCopy }>` in `./copy`.
  - `categoryEmojis: Record<string, string>` and `fallbackCategoryEmoji: string` in `./copy`.
  - `menuEmptyHint: Record<Locale, string>` in `./copy`.
  - `MenuHero({ id, copy, count, priority }: { id: string; copy: MenuSectionCopy; count: number; priority?: boolean })`.
  - `MenuSearch({ open, onOpen, onClose, value, onChange, count, triggerRef }: { open: boolean; onOpen: () => void; onClose: () => void; value: string; onChange: (value: string) => void; count: number; triggerRef: RefObject<HTMLButtonElement | null> })`.
  - `MenuExplorer({ sushiCategories, sushiMenu, kitchenCategories, kitchenMenu })` with no `allergensLink`, no tab state.
  - `MenuCategoryNav({ categories, activeId, onSelect })` unchanged signature, flat rendering.
  - `MenuEmpty()` with no props.

- [ ] **Step 1: Rewrite the menu unit tests first**

In `src/components/menu/menu.test.tsx`:

Remove `switchToKitchen`. Add:

```tsx
import { categoryEmojis, menuSectionsCopy } from "./copy";

async function openSearch(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Gericht suchen" }));
  return screen.getByRole("searchbox", { name: "Gericht suchen" });
}
```

Replace the two tab tests and the arrow-key test with:

```tsx
it("shows both menu sections without a cuisine switch", () => {
  renderMenu();

  expect(screen.queryByRole("tab")).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Sushi Menüs" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Maki" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Vorspeisen" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Gebratener Reis" })).toBeInTheDocument();
  expect(screen.getByText("115 Gerichte")).toBeInTheDocument();
  expect(screen.getByText("49 Gerichte")).toBeInTheDocument();

  const images = screen.getAllByRole("img");
  expect(images).toHaveLength(2);
  for (const image of images) {
    expect(image.getAttribute("alt")).toMatch(/^Symbolbild:/);
  }
});

it("opens and closes the collapsed search and restores the full menu", async () => {
  const user = userEvent.setup();
  renderMenu();

  expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
  const trigger = screen.getByRole("button", { name: "Gericht suchen" });
  await user.click(trigger);

  const search = screen.getByRole("searchbox", { name: "Gericht suchen" });
  expect(search).toHaveFocus();
  expect(screen.getByText("164 Gerichte")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Suche schließen" }));
  expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Gericht suchen" })).toHaveFocus();
  expect(screen.getByRole("heading", { level: 2, name: "Maki" })).toBeInTheDocument();
});

it("maps every category to an emoji and localizes both heroes", () => {
  for (const category of [...sushiCategories, ...mainCategories]) {
    expect(categoryEmojis[category.id]).toBeTruthy();
  }
  for (const copy of Object.values(menuSectionsCopy)) {
    for (const section of [copy.sushi, copy.kitchen]) {
      expect(section.imageAlt.startsWith(`${section.symbol}:`)).toBe(true);
      expect(section.title.length).toBeGreaterThan(0);
      expect(section.count(2)).toContain("2");
    }
  }
});
```

Update the search test to remove `switchToKitchen` and open search first:

```tsx
it("searches dish names globally, normalizes diacritics, and shows the count", async () => {
  const user = userEvent.setup();
  renderMenu();
  const search = await openSearch(user);

  await user.type(search, "pho");

  expect(screen.getByRole("heading", { level: 3, name: "Phở" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3, name: "Pho Tron" })).toBeInTheDocument();
  expect(screen.getByText("3 Gerichte")).toBeInTheDocument();
  expect(screen.queryByRole("heading", { level: 2, name: "Maki" })).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Nudelsuppen" })).toBeInTheDocument();

  await user.clear(search);
  await user.type(search, "3S");

  expect(screen.getByRole("heading", { level: 3, name: "3S Rolls" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3, name: "3S Salat" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3, name: "3S Spezial-Soße" })).toBeInTheDocument();
  expect(screen.getByText("5 Gerichte")).toBeInTheDocument();
});
```

Update the empty-state test to open search first:

```tsx
it("shows one empty state when the search has no matches", async () => {
  const user = userEvent.setup();
  renderMenu();
  const search = await openSearch(user);
  await user.type(search, "zzzz");

  expect(screen.getByRole("status")).toHaveTextContent("Keine Gerichte gefunden.");
});
```

Remove `await switchToKitchen(user);` from the variant, Sommerrollen and allergen-fallback tests.

- [ ] **Step 2: Run the menu tests to confirm RED**

Run: `pnpm test src/components/menu/menu.test.tsx`

Expected: FAIL — no `MenuExplorer` sections yet, no collapsed search, no hero images/copy imports.

- [ ] **Step 3: Add menu section copy, emoji map and empty hint**

Create `src/components/menu/copy.ts` with:

```ts
import type { Locale } from "@/content/types";

export interface MenuSectionCopy {
  kicker: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  symbol: string;
  count: (count: number) => string;
}

export const menuSectionsCopy: Record<
  Locale,
  { sushi: MenuSectionCopy; kitchen: MenuSectionCopy }
> = {
  de: {
    sushi: {
      kicker: "01 · Sushi",
      title: "Sushi",
      intro: "Maki, Nigiri, Inside-Out und Special Rolls – frisch gerollt.",
      imageSrc: "/images/signature-deluxe.jpg",
      imageAlt: "Symbolbild: Sushi-Platte mit verschiedenen Rollen und Nigiri",
      symbol: "Symbolbild",
      count: (count) => `${count} ${count === 1 ? "Gericht" : "Gerichte"}`,
    },
    kitchen: {
      kicker: "02 · Vietnamesische Küche",
      title: "Vietnamesische Küche",
      intro: "Phở, Bún Bò Nam Bộ, Currys und Bowls – frisch gekocht.",
      imageSrc: "/images/pho.jpg",
      imageAlt: "Symbolbild: Phở mit frischen Kräutern",
      symbol: "Symbolbild",
      count: (count) => `${count} ${count === 1 ? "Gericht" : "Gerichte"}`,
    },
  },
  en: {
    sushi: {
      kicker: "01 · Sushi",
      title: "Sushi",
      intro: "Maki, nigiri, inside-out and special rolls — freshly rolled.",
      imageSrc: "/images/signature-deluxe.jpg",
      imageAlt: "Symbol image: sushi platter with assorted rolls and nigiri",
      symbol: "Symbol image",
      count: (count) => `${count} ${count === 1 ? "dish" : "dishes"}`,
    },
    kitchen: {
      kicker: "02 · Vietnamese Kitchen",
      title: "Vietnamese Kitchen",
      intro: "Phở, bún bò nam bộ, curries and bowls — freshly cooked.",
      imageSrc: "/images/pho.jpg",
      imageAlt: "Symbol image: phở with fresh herbs",
      symbol: "Symbol image",
      count: (count) => `${count} ${count === 1 ? "dish" : "dishes"}`,
    },
  },
  vi: {
    sushi: {
      kicker: "01 · Sushi",
      title: "Sushi",
      intro: "Maki, nigiri, inside-out và special rolls – cuộn tươi.",
      imageSrc: "/images/signature-deluxe.jpg",
      imageAlt: "Hình minh họa: đĩa sushi với nhiều loại cuộn và nigiri",
      symbol: "Hình minh họa",
      count: (count) => `${count} món`,
    },
    kitchen: {
      kicker: "02 · Ẩm thực Việt",
      title: "Ẩm thực Việt",
      intro: "Phở, bún bò Nam Bộ, cà ri và bowl – nấu mới.",
      imageSrc: "/images/pho.jpg",
      imageAlt: "Hình minh họa: phở với rau thơm tươi",
      symbol: "Hình minh họa",
      count: (count) => `${count} món`,
    },
  },
};

export const categoryEmojis: Record<string, string> = {
  "sushi-menus": "🍱",
  maki: "🍣",
  "inside-out": "🍥",
  "crunchy-inside-out": "🍤",
  sashimi: "🐟",
  nigiri: "🍣",
  "panierte-big": "🍤",
  "panierte-mini": "🥟",
  "special-rolls": "✨",
  "fire-special-nigiri": "🔥",
  temaki: "🌯",
  vorspeisen: "🥟",
  salate: "🥗",
  suppen: "🍲",
  teriyaki: "🍗",
  "poke-bowl": "🥣",
  "wok-gerichte": "🍚",
  nudelsuppen: "🍜",
  nudelsalate: "🥢",
  "gebratene-nudeln": "🍝",
  "gebratener-reis": "🍛",
};

export const fallbackCategoryEmoji = "🍽️";

export const menuEmptyHint: Record<Locale, string> = {
  de: "Versuchen Sie einen anderen Suchbegriff.",
  en: "Try a different search term.",
  vi: "Thử từ khóa khác.",
};
```

- [ ] **Step 4: Add the uniform hero and empty state**

Create `src/components/menu/MenuHero.tsx`:

```tsx
import Image from "next/image";

import { Container } from "@/components/ui/Container";

import type { MenuSectionCopy } from "./copy";

export function MenuHero({
  id,
  copy,
  count,
  priority = false,
}: {
  id: string;
  copy: MenuSectionCopy;
  count: number;
  priority?: boolean;
}) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="relative isolate flex min-h-[260px] items-end overflow-hidden sm:min-h-[340px]"
    >
      <Image
        src={copy.imageSrc}
        alt={copy.imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
      />
      <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#f6f2e7] uppercase backdrop-blur">
        {copy.symbol}
      </span>
      <Container className="relative z-10 pt-24 pb-8 sm:pb-10">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-pop uppercase">
          {copy.kicker}
        </p>
        <h2
          id={titleId}
          className="mt-2 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.045em] text-[#f6f2e7]"
        >
          {copy.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#f6f2e7]/80">
          <span>{copy.count(count)}</span>
          <span aria-hidden="true"> · </span>
          {copy.intro}
        </p>
      </Container>
    </section>
  );
}
```

Create `src/components/menu/MenuEmpty.tsx`:

```tsx
"use client";

import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/content/types";

import { menuEmptyHint } from "./copy";

export function MenuEmpty() {
  const locale = useLocale() as Locale;
  const t = useTranslations("menu");

  return (
    <div role="status" className="py-20 text-center">
      <p className="font-display text-xl font-semibold text-ink">
        {t("noResults")}
      </p>
      <p className="mt-2 text-sm text-muted">{menuEmptyHint[locale]}</p>
    </div>
  );
}
```

- [ ] **Step 5: Replace `MenuSearch` with the collapsed search**

In `src/components/menu/MenuSearch.tsx`, import `X` from `lucide-react` and keep the existing count copy. Change the signature to the one in Interfaces. Closed state returns only a 40px magnifier button with `aria-label={t("search")}`, `aria-expanded={false}`, `aria-controls="menu-search"`. Open state renders a full-width neutral-border input (`id="menu-search"`, `autoFocus`, label `t("search")`), the live count, and a close button (`aria-label={t("closeSearch")}`, `X` icon). Add `onKeyDown` Escape → `onClose`. Use a ref to focus the input on open and refocus the trigger after closing (track previous open with a ref). Do not use `focus:border-accent` or a lime shadow; use `focus:border-muted`.

- [ ] **Step 6: Make `MenuCategoryNav` a flat emoji rail**

Remove `Fragment`, the split/break logic and the wrap classes. Keep the signature. Import `categoryEmojis`, `fallbackCategoryEmoji` from `./copy`. Render one `nav` with `className="scrollbar-none flex min-w-0 flex-1 gap-2 overflow-x-auto"` and a row of links. Each link contains `<span aria-hidden="true">{categoryEmojis[category.id] ?? fallbackCategoryEmoji}</span>` before the localized name. Keep `aria-current`, active ink fill and anchor href. No group labels, no divider, no `mt-3`.

- [ ] **Step 7: Rebuild `MenuExplorer`**

Remove `MenuTabs`, `allergensLink`, `ReactNode`, tab state and the tabpanels. Add:

```tsx
const copy = menuSectionsCopy[locale];
const [searchOpen, setSearchOpen] = useState(false);
```

Compute:

```tsx
const visibleSushiItems = useMemo(
  () => filterMenuItemsByName(sushiMenu, query, locale),
  [sushiMenu, locale, query],
);
const visibleKitchenItems = useMemo(
  () => filterMenuItemsByName(kitchenMenu, query, locale),
  [kitchenMenu, locale, query],
);
const visibleSushiCategories = useMemo(/* category IDs with matches */);
const visibleKitchenCategories = useMemo(/* same for kitchen */);
const allVisibleCategories = [...visibleSushiCategories, ...visibleKitchenCategories];
const totalVisible = visibleSushiItems.length + visibleKitchenItems.length;
const hasResults = totalVisible > 0;
```

`activeId` checks `allVisibleCategories`. `closeSearch` sets searchOpen false, query empty and `activeCategoryId` null.

Render:
- sticky toolbar (`sticky top-[78px] z-30 border-b border-line bg-bg/95 backdrop-blur`) with `Container className="py-2"`;
  - when `searchOpen`: one full-width `<MenuSearch open ... onClose={closeSearch} count={totalVisible} />`;
  - otherwise: `<div className="flex items-center gap-2">` with `<MenuSearch open={false} onOpen={() => setSearchOpen(true)} ... />` and `<MenuCategoryNav categories={allVisibleCategories} ... />`.
- sushi section when `visibleSushiItems.length > 0`:
  `<MenuHero id="menu-sushi" copy={copy.sushi} count={sushiMenu.length} priority />` and `<Container className="py-8 sm:py-10"><MenuList categories={visibleSushiCategories} items={visibleSushiItems} /></Container>`;
- kitchen section with `id="menu-kitchen"`, `copy.kitchen`, `count={kitchenMenu.length}`, not priority;
- when `!hasResults`, one `<Container className="py-8"><MenuEmpty /></Container>` instead of the sections.

- [ ] **Step 8: Update the page head, messages, MenuList and delete MenuTabs**

`src/app/[locale]/speisekarte/page.tsx`:
- remove `Ticker`, `homeCopy`, `PageHead` imports and the `allergensLink` prop;
- render a compact page head section with `Container className="py-8 sm:py-10"`, the eyebrow, `h1` with the exact `t("title")`, `<p>{t("intro")}</p>` and a text `<Link href="/allergene">{t("allergens")}</Link>` below;
- keep the price footnote and `ReserveBand`.

Messages:
- replace `menu.intro` with the exact slogan values;
- add `menu.closeSearch`: DE `Suche schließen`, EN `Close search`, VI `Đóng tìm kiếm`;
- remove `menu.tabSushi` and `menu.tabKitchen` (no longer used).

`MenuList.tsx`:
- remove the empty-state branch, `useTranslations`, the hint `copy` and the `locale`-only usage if possible; the component still uses `useLocale` for category names;
- change the section `scroll-mt-72 lg:scroll-mt-60` to `scroll-mt-36`.

Delete `src/components/menu/MenuTabs.tsx`.

- [ ] **Step 9: Run the menu unit tests and the full quality gates**

Run:

```bash
pnpm test src/components/menu/menu.test.tsx
pnpm typecheck
pnpm lint
pnpm test
```

Expected: menu tests pass; 129/129 unit tests; typecheck and lint pass.

- [ ] **Step 10: Commit**

```bash
git add src/components/menu src/app/[locale]/speisekarte/page.tsx src/messages/de.json src/messages/en.json src/messages/vi.json
git commit -m "feat: merge menu into two continuous hero sections"
```

---

### Task 2: E2E coverage, visual verification and docs

**Files:**
- Modify: `e2e/phase1.spec.ts`
- Modify: `docs/decisions.md`
- Modify: `docs/qa/phase-1-report.md`
- Modify: `docs/progress/phase-1.html`
- Modify: `docs/superpowers/specs/2026-11-29-menu-continuous-sections-design.md`

**Interfaces:**
- Consumes: the Task 1 implementation and test IDs (`#cat-*`, `#menu-search`, `#menu-item-*`).
- Produces: updated E2E suite, decision D-044, QA/progress records, accepted spec.

- [ ] **Step 1: Rewrite the menu E2E test**

Replace the old “menu defaults to Sushi…” test with:

```ts
test("menu shows both sections, uniform heroes, and searches globally", async ({
  page,
}) => {
  await page.goto("/speisekarte");

  await expect(page.getByRole("tab")).toHaveCount(0);
  await expect(
    page.getByText("Frisch gerollt, frisch gekocht – jeden Tag."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Allergene & Zusatzstoffe", exact: true }),
  ).toBeVisible();

  await expect(page.locator("#cat-sushi-menus-title")).toHaveText("Sushi Menüs");
  await expect(page.locator("#cat-vorspeisen-title")).toHaveText("Vorspeisen");
  await expect(page.locator("#cat-maki-title")).toBeVisible();
  await expect(page.locator("#cat-gebratener-reis-title")).toBeVisible();

  const heroes = page.locator('img[alt^="Symbolbild"]');
  await expect(heroes).toHaveCount(2);
  for (let index = 0; index < 2; index += 1) {
    await heroes.nth(index).scrollIntoViewIfNeeded();
    await expect
      .poll(async () =>
        heroes
          .nth(index)
          .evaluate((image) => (image as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }

  await page.getByRole("button", { name: "Gericht suchen" }).click();
  await page.locator("#menu-search").fill("pho");

  await expect(page.locator("p[aria-live='polite']")).toHaveText("3 Gerichte");
  await expect(page.locator("#menu-item-77-name")).toHaveText("Phở");
  await expect(page.locator("#menu-item-79-name")).toHaveText("Pho Tron");
  await expect(page.locator("#menu-item-83-name")).toHaveText("Pho Xao");
  await expect(page.locator("#cat-maki-title")).toHaveCount(0);
  await expect(page.locator("#cat-nudelsuppen-title")).toHaveText("Nudelsuppen");
  await expect(page.locator("#menu-item-3-name")).toHaveCount(0);

  await page.getByRole("button", { name: "Suche schließen" }).click();
  await expect(page.locator("#menu-search")).toHaveCount(0);
  await expect(page.locator("#cat-maki-title")).toBeVisible();
});
```

In the allergen-fallback E2E, remove the tab click so both sections are used directly.

- [ ] **Step 2: Run the full E2E suite**

Run: `pnpm test:e2e`

Expected: 54/54 pass, including the updated menu test, six axe runs and 390/1440 overflow checks.

- [ ] **Step 3: Visually verify the production build**

Start the standalone server as in `playwright.config.ts`, then capture:

```bash
pnpm exec playwright screenshot --viewport-size=390,844 --wait-for-timeout=2500 --full-page http://localhost:3000/speisekarte /tmp/menu-mobile.png
pnpm exec playwright screenshot --viewport-size=1440,900 --wait-for-timeout=2500 --full-page http://localhost:3000/speisekarte /tmp/menu-desktop.png
```

Inspect: uniform heroes, toolbar above the sushi hero, collapsed search, flat emoji chips, no ticker, no clipping/overflow, both heroes show `Symbolbild`.

- [ ] **Step 4: Record decision D-044**

Append to `docs/decisions.md`:

```markdown
| D-044 | 2026-11-29 | **Menu một trang, hai section** (Sushi + Vietnamese Kitchen), bỏ tab/switch; page head gọn với slogan “Frisch gerollt, frisch gekocht – jeden Tag.” và link allergen dạng chữ; toolbar trên sushi hero, search thu gọn bằng kính lúp, chip flat list có emoji, bỏ ticker menu; hai hero đồng nhất; search global. | Chủ dự án muốn menu bớt đơn điệu, không thích switch, muốn search kín đáo và chip có emoji. | Menu covers; editorial tabs; giữ tabs | Accepted |
```

- [ ] **Step 5: Update the QA report and progress artifact**

QA: add a “Menu redesign (D-044)” subsection with:
- no tabs; both sections visible; heroes use `signature-deluxe.jpg` and `pho.jpg` with `Symbolbild`;
- slogan and allergen link in page head; no menu ticker;
- collapsed search + flat emoji chips;
- 129/129 unit, 54/54 E2E, axe and overflow pass.

Progress:
- decision range → `D-001 → D-044`;
- add a “Đã chốt” bullet for D-044;
- update the Wave 5 state to mention the continuous two-section menu;
- keep unit 129/129 and E2E 54/54.

Spec: change status to `Accepted`.

- [ ] **Step 6: Run final verification**

Run:

```bash
pnpm verify
pnpm test:e2e
```

Expected: `pnpm verify` passes (129/129 unit, lint, typecheck, standalone build); `pnpm test:e2e` passes 54/54.

- [ ] **Step 7: Commit docs and E2E**

```bash
git add e2e/phase1.spec.ts docs/decisions.md docs/qa/phase-1-report.md docs/progress/phase-1.html docs/superpowers/specs/2026-11-29-menu-continuous-sections-design.md docs/superpowers/plans/2026-11-29-menu-continuous-sections.md
git commit -m "docs: record continuous menu redesign and verification"
```

---

## Self-review

- **Spec coverage:** page head/slogan/allergen, no ticker, toolbar above hero, uniform heroes, collapsed search, flat emoji chips, global filtering, hidden sections, empty state, no tabs, tests/docs are covered by Tasks 1–2.
- **Type consistency:** `MenuSectionCopy`/`menuSectionsCopy`/`categoryEmojis`/`menuEmptyHint` are defined in `copy.ts`; `MenuHero`, `MenuSearch`, `MenuExplorer`, `MenuCategoryNav`, `MenuEmpty` signatures match the interfaces.
- **Review Focus:** no-match state, “pho” hiding sushi, close-search restore, emoji completeness and hero loading each have the named test in Task 1 or Task 2.
