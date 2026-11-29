# 3S Sushi Phase 1 Production Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the production phase-1 website for 3S Sushi Leipzig: sushi-first menu, DE/EN/VI, dark/light, reservation request email, static/OSM map, SEO, legal/allergen pages, tested and deployable.

**Architecture:** Next.js App Router with TypeScript strict and Tailwind CSS. Content lives in typed TS modules validated by Zod; `next-intl` handles German (default), English, and Vietnamese routes. The reservation form posts to a server-side Route Handler that calls Resend; no database. The production build ports only the Night Market design system from the prototype, not its legacy CSS/HTML.

**Tech Stack:** Node 22 LTS, pnpm, Next.js (latest stable, App Router), TypeScript strict, Tailwind CSS, next-intl, Zod, Resend, react-hook-form, @hookform/resolvers, lucide-react, Vitest, React Testing Library, Playwright, @axe-core/playwright, Cloudflare Web Analytics.

**Spec:** `docs/superpowers/specs/2026-11-29-vietnam-food-website-design.md` (read §3, §5, §6, §7, §9, §10, §11, §12, §14, §18, §19). Supporting docs: `docs/decisions.md`, `docs/content-todo.md`, `docs/allergen-launch-checklist.md`, `docs/source/allergen-legend.md`, `docs/menu-inventory.md`, `docs/handoff/2026-11-29-night-market-prototype-handoff.md`.

> **Hosting update — D-028 (2026-11-29):** Deploy target is a **DigitalOcean Droplet** in Frankfurt, not Vercel. Ignore Vercel-specific steps below: use server `.env` on the droplet instead of Vercel env; use Cloudflare Web Analytics instead of `@vercel/analytics`; record a local/CI build instead of a Vercel preview. See `docs/decisions.md` D-028.

## Global Constraints

- Restaurant: **3S Sushi**, Lützner Str. 133, 04179 Leipzig. Phones: 0341 24706728 (primary), 0341 24841334.
- Hours until owner confirms: daily 12:00–22:00 Europe/Berlin; open/closed status must use this timezone.
- Default locale **de** at `/`; **en** at `/en`; **vi** at `/vi`. German legal pages are authoritative; EN/VI are translations.
- Visual direction: **Night Market**; dark default, light toggle persisted in `localStorage`; no flash of wrong theme.
- **Sushi-first**: home hero/signature and menu tab order; menu has tabs “Sushi” (default) and “Vietnamesische Küche”.
- Menu sources: main `docs/source/menu-source.pdf` (49 base items / 175 variant objects = 146 selectable + 29 synthetic Standard), sushi `docs/source/sushi-menu-source.pdf` (11 categories / 115 items / 131 variants, including Temaki Te1–Te6 and F5). P1–P7 = **Panierte Big Rolls**; Pa1–Pa7 = **Panierte Mini Rolls**; Pa5/Pa7 = **6,50 €**; Special Rolls 4 pcs = **6,50 €**, 8 pcs = **7,50 €**.
- Phase 1 does **not** include vegan/vegetarian filter, ordering, checkout, payments, accounts, loyalty, live availability, app, multi-location.
- Allergens: legend A–N + additives 1–13 from `docs/source/allergen-legend.pdf`; show codes + legend for items with codes; items without codes show “Allergene auf Anfrage”, never blank/allergen-free. H/I duplicate and sulfite (12) remain pending confirmation.
- Map: static map/OSM **click-to-load** only; “Route planen” opens Google Maps. No Google Maps embed in phase 1.
- Reservation form: server-side Route Handler + Resend; `RESEND_API_KEY` only in env (`.env.local` / env trên droplet), never in client code, repo, or logs. No database; no general contact form.
- Fonts: self-host **Bricolage Grotesque** + **Be Vietnam Pro** with latin/latin-ext/vietnamese subsets; no runtime Google Fonts.
- No fake reviews/testimonials, no unverified claims, no stock photo assigned to a specific dish.
- Accessibility WCAG 2.1 AA; Lighthouse mobile targets Performance ≥90, Accessibility ≥95, SEO ≥95, Best Practices ≥95.
- Commits are local per task; do not push without explicit approval. Never commit `.env.local` or secrets.
- Content gaps stay in `docs/content-todo.md`; decisions append to `docs/decisions.md`. Never invent prices, allergens, or dishes.

## Review Focus

1. **Allergen display:** item-level codes first; if the item has none, show the selected variant’s codes; only show “Allergene auf Anfrage” when both are empty. Cover items 3 and 9 (variant-only) and 6/47/86 (no codes); test in Task 9.
2. **Menu data oddities:** Pa5/Pa7 = 6,50 €, P = Panierte Big Rolls, Pa = Panierte Mini Rolls, Special Rolls 4/8 pricing; test in Task 5.
3. **Locale deep links:** switching locale on `/en/menu`, `/vi/thuc-don`, and nested legal pages preserves the page; unknown locale returns 404; test in Task 6.
4. **Reservation edge cases:** past date, outside opening hours, party >12, missing privacy consent, honeypot; API key never appears in client bundle; test in Task 10.
5. **Theme/map:** no flash of wrong theme, localStorage failure falls back to dark, OSM iframe is not created before click; test in Tasks 2 and 10.

---

## File Structure

```text
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      speisekarte/page.tsx
      besuch/page.tsx
      ueber-uns/page.tsx
      kontakt/page.tsx
      impressum/page.tsx
      datenschutz/page.tsx
      allergene/page.tsx
      not-found.tsx
    api/reservation/route.ts
    globals.css
    layout.tsx
  components/
    layout/SiteHeader.tsx, SiteFooter.tsx, MobileNav.tsx, ThemeToggle.tsx, LocaleSwitcher.tsx
    home/Hero.tsx, SignatureDishes.tsx, StorySection.tsx, Gallery.tsx, VisitTeaser.tsx
    menu/MenuTabs.tsx, MenuCategoryNav.tsx, MenuSearch.tsx, MenuList.tsx, MenuItemRow.tsx, VariantSelector.tsx, AllergenCodes.tsx
    visit/ReservationForm.tsx, MapCard.tsx, OpeningHoursTable.tsx
    ui/Button.tsx, Section.tsx, OpenStatus.tsx, Container.tsx
  content/
    types.ts
    site.ts
    allergens.ts
    hours.ts
    menu/main.ts
    menu/sushi.ts
    menu/categories.ts
  i18n/routing.ts, request.ts, navigation.ts
  lib/
    format.ts
    open-status.ts
    validation/reservation.ts
    email.ts
    rate-limit.ts
    cn.ts
  messages/de.json, en.json, vi.json
  test/setup.ts
  proxy.ts
e2e/phase1.spec.ts
public/
  fonts/
  images/
docs/
  decisions.md
  content-todo.md
  progress/ (artifact source notes)
```

**Boundaries:** content modules own data; components own rendering; `lib` owns pure logic; route handlers own I/O. No component reads the PDFs or env directly.

## Execution Strategy (Workflow)

The user explicitly requested Workflow with maximum safe parallelism. Use `superpowers:workflow-authoring` to write the workflow after this plan is approved.

- **Wave 0 (single):** install Node/pnpm, create branch/worktree, scaffold, baseline tests.
- **Wave 1 (parallel, read-only):** extract main menu data, extract sushi menu data, audit prototype copy/assets, draft legal/allergen content outline. Agents write to separate draft files only.
- **Wave 2 (sequential foundation):** design tokens/fonts/theme, content schemas/site config, i18n routing/messages, layout shell. These define interfaces every page consumes.
- **Wave 3 (parallel, disjoint files):** main menu data, sushi menu data, EN/VI menu translation drafts, home page, menu page, visit page, about/contact pages, legal/allergen pages. Shared components are frozen before this wave; page agents do not edit `layout.tsx`, `messages/*`, or shared UI without the integrator.
- **Wave 4 (parallel):** reservation API + tests, SEO/schema/sitemap, E2E/axe suite, independent code reviews. Reviewers get the diff and the spec, not the implementer’s conclusions.
- **Wave 5 (single):** integrate, run `pnpm verify`, fix, deploy preview if DigitalOcean/CI access exists, update decision log/content TODO/artifact.

Each workflow agent must have a disjoint file list. The integrator owns `src/app/[locale]/layout.tsx`, `src/messages/*`, `package.json`, and shared UI; only the integrator edits them. If a task needs a new shared interface, it returns a request instead of editing shared files.

---

## Tasks

### Task 1: Scaffold and quality gates

**Files:**
- Create: `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc`, `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `.gitignore`, `src/lib/format.ts`, `src/lib/format.test.ts`, `src/test/setup.ts`, `README.md` (update)
- Modify: `README.md`

**Interfaces:**
- Produces: `formatPriceCents(cents: number, locale?: "de" | "en" | "vi"): string`.

- [ ] **Step 1: Install toolchain**

Run: `brew install node@22 && corepack enable && corepack prepare pnpm@latest --activate`
Expected: `node -v` prints v22.x; `pnpm -v` prints a version.

- [ ] **Step 2: Scaffold Next.js**

Run: `pnpm create next-app@latest . --ts --eslint --tailwind --app --src-dir --import-alias "@/*" --use-pnpm --no-turbopack`
Expected: app scaffolded without overwriting `docs/` or `prototype/`.

- [ ] **Step 3: Add dependencies**

Run: `pnpm add next-intl zod resend react-hook-form @hookform/resolvers lucide-react clsx tailwind-merge @vercel/analytics`
Run: `pnpm add -D vitest @vitest/coverage-v8 jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom @playwright/test @axe-core/playwright prettier prettier-plugin-tailwindcss`
Expected: installs succeed; `pnpm build` still runs.

- [ ] **Step 4: Write the failing price-format test**

```ts
// src/lib/format.test.ts
import { describe, expect, it } from "vitest";
import { formatPriceCents } from "./format";

describe("formatPriceCents", () => {
  it("formats cents as German euros", () => {
    expect(formatPriceCents(650)).toBe("6,50 €");
    expect(formatPriceCents(750)).toBe("7,50 €");
    expect(formatPriceCents(0)).toBe("0,00 €");
  });
});
```

- [ ] **Step 5: Run test to verify it fails**

Run: `pnpm vitest run src/lib/format.test.ts`
Expected: FAIL with “Cannot find module './format'” or equivalent.

- [ ] **Step 6: Implement `formatPriceCents`**

Use `Intl.NumberFormat` with `style: "currency"`, `currency: "EUR"`, and the requested locale (`de-DE` default). Keep the value a number; no floating-point arithmetic.

- [ ] **Step 7: Add scripts and env template**

`package.json` scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`, `verify` (`typecheck && lint && test && build`). `.env.example` lists `RESEND_API_KEY=`, `RESERVATION_TO_EMAIL=`, `RESERVATION_FROM_EMAIL=`, `NEXT_PUBLIC_SITE_URL=http://localhost:3000`. `.gitignore` includes `.env*.local`, `.next`, `playwright-report`, `test-results`.

- [ ] **Step 8: Run verification**

Run: `pnpm test && pnpm typecheck && pnpm lint && pnpm build`
Expected: all pass.

- [ ] **Step 9: Commit**

```bash
git add package.json pnpm-lock.yaml next.config.ts tsconfig.json eslint.config.mjs .prettierrc vitest.config.ts playwright.config.ts .env.example .gitignore src/lib/format.ts src/lib/format.test.ts src/test/setup.ts README.md
git commit -m "chore: scaffold Next.js phase 1 and quality gates"
```

### Task 2: Design tokens, fonts, and theme

**Files:**
- Create: `src/app/globals.css`, `src/lib/fonts.ts`, `src/components/layout/ThemeToggle.tsx`, `src/components/layout/ThemeScript.tsx`, `src/lib/theme.ts`, `src/lib/theme.test.ts`
- Reference only: `prototype/assets/css/night.css`, `prototype/assets/fonts/`

**Interfaces:**
- Produces: `ThemeToggle` client component with `aria-pressed`; `ThemeScript` inline script; CSS variables `--paper`, `--surface`, `--ink`, `--line`, `--accent`, `--coral`, `--font-display`, `--font-body`.

- [ ] **Step 1: Copy fonts and images**

Use `next/font/google` for Bricolage Grotesque + Be Vietnam Pro with latin/latin-ext/vietnamese subsets (D-025); do not copy WOFF2 files or use `public/fonts`. Copy licensed prototype images to `public/images/` and retain `prototype/CREDITS.md` reference.

- [ ] **Step 2: Write failing theme tests**

```ts
// src/lib/theme.test.ts
import { describe, expect, it, vi } from "vitest";
import { readStoredTheme, writeStoredTheme } from "./theme";

describe("theme persistence", () => {
  it("defaults to dark when storage is empty or throws", () => {
    expect(readStoredTheme({ getItem: () => null })).toBe("dark");
    expect(readStoredTheme({ getItem: () => { throw new Error("blocked"); } })).toBe("dark");
  });
  it("persists light", () => {
    const setItem = vi.fn();
    writeStoredTheme({ setItem }, "light");
    expect(setItem).toHaveBeenCalledWith("vf-theme", "light");
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `pnpm vitest run src/lib/theme.test.ts`
Expected: FAIL because module is missing.

- [ ] **Step 4: Implement theme helpers and `ThemeScript`**

`readStoredTheme(storage)` returns `"light" | "dark"`, defaulting to dark on empty/throw. `writeStoredTheme(storage, theme)` writes `vf-theme`. `ThemeScript` runs before paint, reads query `?mode=` then storage, sets `document.documentElement.dataset.theme`, and sets `color-scheme`.

- [ ] **Step 5: Add Night Market tokens**

In `globals.css`, define dark tokens on `:root`, light tokens on `html[data-theme="light"]` (or equivalent), base typography, focus-visible ring, reduced-motion rules, and the paper/grain background. Port only tokens and base primitives from `night.css`; do not copy legacy `styles.css`.

- [ ] **Step 6: Implement `ThemeToggle`**

Use `lucide-react` Sun/Moon icons; update `data-theme`, storage, `meta[name=theme-color]`, and accessible label. Handle storage failure without crashing.

- [ ] **Step 7: Run tests and build**

Run: `pnpm vitest run src/lib/theme.test.ts && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src/app/globals.css src/lib/fonts.ts src/lib/theme.ts src/lib/theme.test.ts src/components/layout/ThemeToggle.tsx src/components/layout/ThemeScript.tsx public/images
git commit -m "feat: add Night Market tokens, fonts, and theme system"
```

### Task 3: Content schemas, site config, hours, allergen legend

**Files:**
- Create: `src/content/types.ts`, `src/content/site.ts`, `src/content/hours.ts`, `src/content/allergens.ts`, `src/lib/open-status.ts`, `src/lib/open-status.test.ts`, `src/content/content.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = "de" | "en" | "vi"`
  - `type Localized = Record<Locale, string>`
  - `type AllergenCode = "A" | ... | "N"; type AdditiveCode = "1" | ... | "13"`
  - `SiteConfig`, `OpeningHours`, `AllergenLegend`, `MenuItem`, `MenuVariant`, `MenuCategory`
  - `getOpenStatus(now: Date, hours: OpeningHours): { isOpen: boolean; closesAt?: string }`
  - Zod schemas for menu/category/site/reservation content.

- [ ] **Step 1: Write failing open-status tests**

```ts
import { describe, expect, it } from "vitest";
import { getOpenStatus } from "./open-status";

describe("getOpenStatus (Europe/Berlin)", () => {
  it("is open at 12:00 and closed at 21:59", () => {
    expect(getOpenStatus(new Date("2026-11-29T11:00:00Z"), daily12to22).isOpen).toBe(true);
    expect(getOpenStatus(new Date("2026-11-29T21:30:00Z"), daily12to22).isOpen).toBe(false);
  });
});
```
Use explicit UTC instants; do not rely on the machine timezone.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/lib/open-status.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement types, site, hours, allergen legend**

`site.ts` contains name, address, phones, email placeholder, hours placeholder, map coordinates from the prototype (51.331022, 12.3177445), socials empty, domain placeholder. `allergens.ts` contains the exact A–N and 1–13 mapping from `docs/source/allergen-legend.md`, including notes for H/I and sulfite; do not invent missing meanings. `hours.ts` uses Europe/Berlin.

- [ ] **Step 4: Implement `getOpenStatus`**

Use `Intl.DateTimeFormat` with `timeZone: "Europe/Berlin"` to derive weekday/time; handle close at 22:00 and overnight intervals (future-proof but test the current 12–22 case). Return `closesAt` for open state.

- [ ] **Step 5: Add content validation tests**

Test: site name/address/phones; no duplicate allergen codes; all legend entries have `de/en/vi` labels; hours have 7 days; `getOpenStatus` boundaries.

- [ ] **Step 6: Run tests and typecheck**

Run: `pnpm vitest run src/content/content.test.ts src/lib/open-status.test.ts && pnpm typecheck`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/content src/lib/open-status.ts src/lib/open-status.test.ts
git commit -m "feat: add typed site, hours, and allergen content"
```

### Task 4: Main menu data (Vietnamese/Asian)

**Files:**
- Create: `src/content/menu/types.ts`, `src/content/menu/categories.ts`, `src/content/menu/main.ts`, `src/content/menu/main.test.ts`

**Interfaces:**
- Produces: `mainCategories`, `mainMenu` typed with `MenuItem[]`; all 49 base items, 175 variant objects (146 selectable + 29 synthetic Standard); localized names/descriptions for de/en/vi.

- [ ] **Step 1: Write failing data tests**

```ts
import { describe, expect, it } from "vitest";
import { mainMenu, mainCategories } from "./main";

describe("main menu", () => {
  it("has 10 categories, 49 base items, and 175 variant objects", () => {
    expect(mainCategories).toHaveLength(10);
    expect(mainMenu).toHaveLength(49);
    expect(mainMenu.flatMap((i) => i.variants)).toHaveLength(175);
    expect(mainMenu.flatMap((i) => i.variants).filter((v) => v.id !== "standard")).toHaveLength(146);
  });
  it("keeps 3S names and one-price/variant shapes valid", () => {
    expect(mainMenu.find((i) => i.id === "32")?.name.de).toBe("3S Salat");
    expect(mainMenu.every((i) => i.variants.length > 0)).toBe(true);
    expect(mainMenu.every((i) => i.variants.every((v) => v.priceCents > 0))).toBe(true);
  });
  it("has de/en/vi copy for every item", () => {
    for (const item of mainMenu) {
      expect(item.name.en).toBeTruthy();
      expect(item.name.vi).toBeTruthy();
      expect(item.description.en).toBeTruthy();
      expect(item.description.vi).toBeTruthy();
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/content/menu/main.test.ts`
Expected: FAIL.

- [ ] **Step 3: Import data from the PDF/prototype**

Use `docs/source/menu-source.pdf` and `prototype/assets/js/menu-data.js` as sources. Normalize typos, keep prices in cents, preserve variant letters, add allergen codes where present. For EN/VI, draft translations; mark VI for owner review in `docs/content-todo.md` (do not block phase 1).

- [ ] **Step 4: Add schema validation**

Run the Zod `MenuItemSchema` over every item; assert category references exist, IDs unique, and no missing locales.

- [ ] **Step 5: Run tests**

Run: `pnpm vitest run src/content/menu/main.test.ts && pnpm typecheck`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/content/menu/types.ts src/content/menu/categories.ts src/content/menu/main.ts src/content/menu/main.test.ts
git commit -m "feat: add typed main menu content"
```

### Task 5: Sushi menu data

**Files:**
- Create: `src/content/menu/sushi.ts`, `src/content/menu/sushi.test.ts`

**Interfaces:**
- Produces: `sushiCategories`, `sushiMenu` with 11 categories / 115 items / 131 variants, localized copy, allergen codes, size variants for Special Rolls; includes Temaki and F5.

- [ ] **Step 1: Write failing data tests**

```ts
import { describe, expect, it } from "vitest";
import { sushiMenu, sushiCategories } from "./sushi";

describe("sushi menu", () => {
  it("has 11 categories and the confirmed item names/prices", () => {
    expect(sushiCategories.filter((c) => c.group === "sushi")).toHaveLength(11);
    expect(sushiMenu).toHaveLength(115);
    expect(sushiMenu.find((i) => i.id === "Pa5")?.variants[0].priceCents).toBe(650);
    expect(sushiMenu.find((i) => i.id === "Pa7")?.variants[0].priceCents).toBe(650);
    expect(sushiCategories.find((c) => c.id === "panierte-big")?.name.de).toBe("Panierte Big Rolls");
    expect(sushiCategories.find((c) => c.id === "panierte-mini")?.name.de).toBe("Panierte Mini Rolls");
    expect(sushiMenu.filter((i) => i.categoryId === "temaki")).toHaveLength(6);
    expect(sushiMenu.filter((i) => i.categoryId === "fire-special-nigiri")).toHaveLength(5);
  });
  it("has Special Rolls 4/8 prices", () => {
    const sp1 = sushiMenu.find((i) => i.id === "Sp1");
    expect(sp1?.variants.map((v) => v.priceCents)).toEqual([650, 750]);
  });
  it("has de/en/vi copy and valid allergen codes", () => {
    for (const item of sushiMenu) {
      expect(item.name.vi).toBeTruthy();
      for (const code of item.allergens ?? []) expect(/^[A-N]$/.test(code) || /^(1[0-3]|[1-9])$/.test(code)).toBe(true);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/content/menu/sushi.test.ts`
Expected: FAIL.

- [ ] **Step 3: Import and normalize sushi data**

Use the text extraction of `docs/source/sushi-menu-source.pdf`. Normalize “Piltze”, “Titanic”, “Gürke”, “Flugfisch-Kaviar”, “Spizilsoßen”; preserve item IDs. For items with no allergen code, leave `allergens: []` (UI must show “auf Anfrage”); do not infer. P/Pa category names and prices per D-021 D-015.

- [ ] **Step 4: Validate schemas and counts**

Every item has at least one variant; Special Rolls have 4/8 variants with prices 650/750; no duplicate IDs; all categories referenced.

- [ ] **Step 5: Run tests**

Run: `pnpm vitest run src/content/menu/sushi.test.ts && pnpm typecheck`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/content/menu/sushi.ts src/content/menu/sushi.test.ts
git commit -m "feat: add typed sushi menu content"
```

### Task 6: i18n routing, pathnames, and message dictionaries

**Files:**
- Create: `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/navigation.ts`, `src/proxy.ts`, `src/messages/de.json`, `src/messages/en.json`, `src/messages/vi.json`, `src/i18n/routing.test.ts`
- Modify: `next.config.ts`

**Interfaces:**
- Produces: locale routing de/en/vi with pathnames from spec §5; message keys for nav, home, menu, visit, legal, errors.

- [ ] **Step 1: Write failing routing tests**

```ts
import { describe, expect, it } from "vitest";
import { routing } from "./routing";

describe("i18n routing", () => {
  it("uses de as default and supports en/vi", () => {
    expect(routing.defaultLocale).toBe("de");
    expect(routing.locales).toEqual(["de", "en", "vi"]);
  });
  it("maps localized menu paths", () => {
    expect(routing.pathnames["/speisekarte"]).toEqual({ de: "/speisekarte", en: "/menu", vi: "/thuc-don" });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/i18n/routing.test.ts`
Expected: FAIL.

- [ ] **Step 3: Configure next-intl**

Use `createNavigation` and pathnames; default `de` at `/`, `en` at `/en`, `vi` at `/vi`; map `/besuch` → `/visit` → `/ghe-tham`; `/ueber-uns` → `/about` → `/ve-chung-toi`; `/kontakt` → `/contact` → `/lien-he`; legal pages keep `/impressum`, `/datenschutz`, `/allergene` under prefixed locales.

- [ ] **Step 4: Add messages**

Messages contain only UI strings. Menu data carries its own localized copy. Provide DE/EN/VI keys for nav, hero, CTAs, menu tabs/search/empty state, reservation form labels/errors, legal pages, footer, language switcher, 404. Draft VI and mark owner review in `docs/content-todo.md`.

- [ ] **Step 5: Run tests and build**

Run: `pnpm vitest run src/i18n/routing.test.ts && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/i18n src/messages next.config.ts src/proxy.ts
git commit -m "feat: add three-locale routing and messages"
```

### Task 7: Layout shell, header, footer, mobile nav, locale/theme controls

**Files:**
- Create: `src/app/[locale]/layout.tsx`, `src/components/layout/SiteHeader.tsx`, `SiteFooter.tsx`, `MobileNav.tsx`, `LocaleSwitcher.tsx`, `src/components/ui/Button.tsx`, `Container.tsx`, `Section.tsx`, `OpenStatus.tsx`, `src/components/layout/layout.test.tsx`

**Interfaces:**
- Consumes: routing/navigation, messages, site config, `getOpenStatus`, `ThemeToggle`.
- Produces: locale-aware layout with skip link, header nav, language switcher, theme toggle, mobile nav, footer, open-status badge.

- [ ] **Step 1: Write failing component tests**

Test: header renders nav items in the active locale; locale switcher changes path `/speisekarte` → `/en/menu`; mobile nav toggles `aria-expanded`; footer legal links exist; skip link points to `#main`.

- [ ] **Step 2: Implement layout and components**

Use server components where possible; client components only for nav/theme/locale interactions. Header CTA links to localized `/besuch#reservieren`. Phone number uses `tel:`. Bottom mobile bar has call/reserve actions without covering content.

- [ ] **Step 3: Run tests and build**

Run: `pnpm vitest run src/components/layout/layout.test.tsx && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/layout.tsx src/components/layout src/components/ui
git commit -m "feat: add localized layout and navigation"
```

### Task 8: Home page

**Files:**
- Create: `src/app/[locale]/page.tsx`, `src/components/home/Hero.tsx`, `SignatureDishes.tsx`, `StorySection.tsx`, `Gallery.tsx`, `VisitTeaser.tsx`, `src/components/home/home.test.tsx`

**Interfaces:**
- Consumes: site config, sushi menu, main menu, messages, images.
- Produces: sushi-first home with hero, USP strip, 4 sushi signatures, story, gallery, hours/location, reservation CTA.

- [ ] **Step 1: Write failing home tests**

Test: hero headline is sushi-first; signature items are sushi (IDs S13/S8/Sp1/U4); CTA links point to localized menu and visit; no fake review/testimonial; open status rendered.

- [ ] **Step 2: Implement home**

Use `next/image` with local images; hero priority; 4:5 signature images; no stock image assigned to a specific dish if it is not the dish. Text from messages; menu prices from content. Keep animation CSS subtle and reduced-motion safe.

- [ ] **Step 3: Run tests and build**

Run: `pnpm vitest run src/components/home/home.test.tsx && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/page.tsx src/components/home
git commit -m "feat: add sushi-first home page"
```

### Task 9: Menu page with tabs, search, variants, allergens

**Files:**
- Create: `src/app/[locale]/speisekarte/page.tsx`, `src/components/menu/MenuTabs.tsx`, `MenuCategoryNav.tsx`, `MenuSearch.tsx`, `MenuList.tsx`, `MenuItemRow.tsx`, `VariantSelector.tsx`, `AllergenCodes.tsx`, `src/components/menu/menu.test.tsx`

**Interfaces:**
- Consumes: main/sushi content, allergen legend, messages, format price.
- Produces: sushi-default tabs; category nav; search by name; variant selector; allergen codes + legend link; “auf Anfrage” fallback.

- [ ] **Step 1: Write failing menu tests**

Test: default tab is Sushi; switching to Vietnamesische Küche shows main categories; search finds “pho” and “3S”; selecting a variant updates price; Pa5/Pa7 show 6,50 €; items 3 and 9 show their selected variant’s allergen codes; items 6/47/86 show “Allergene auf Anfrage”; items with item-level codes show decoded legend link; a one-option item does not render a selector; no vegan filter exists.

- [ ] **Step 2: Implement menu UI**

Use URL search params for tab/query/category if practical; keep client-side filtering lightweight. Do not render empty allergen labels. Allergen codes link to `/allergene` with localized path. Special Rolls show 4/8 pcs labels and prices. P/Pa names exactly as confirmed.

- [ ] **Step 3: Run tests and build**

Run: `pnpm vitest run src/components/menu/menu.test.tsx && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/speisekarte/page.tsx src/components/menu
git commit -m "feat: add sushi-first menu with allergens and variants"
```

### Task 10: Visit page, reservation form, Resend Route Handler

**Files:**
- Create: `src/app/[locale]/besuch/page.tsx`, `src/components/visit/ReservationForm.tsx`, `OpeningHoursTable.tsx`, `MapCard.tsx`, `src/lib/validation/reservation.ts`, `src/lib/rate-limit.ts`, `src/lib/email.ts`, `src/app/api/reservation/route.ts`, `src/components/visit/visit.test.tsx`, `src/lib/validation/reservation.test.ts`, `src/app/api/reservation/route.test.ts`

**Interfaces:**
- Consumes: site config, hours, messages.
- Produces: reservation request form; `ReservationInputSchema`; `sendReservationEmail`; `POST /api/reservation`; OSM click-to-load map.

- [ ] **Step 1: Write failing validation tests**

Test: valid input passes; past date fails; outside 12:00–22:00 fails; party >12 fails; missing privacy consent fails; honeypot filled fails; invalid email/phone fails.

- [ ] **Step 2: Write failing API tests**

Mock `resend.emails.send`; assert valid request returns 200 and calls send once; invalid returns 400; missing env returns a safe error; API key never appears in response; rate limiter rejects repeated requests.

- [ ] **Step 3: Implement validation, rate limiter, email, route**

Use Zod; parse date/time in Europe/Berlin; min 2 hours ahead, max 30 days; party 1–12; honeypot; best-effort in-memory rate limit; Resend with `RESERVATION_TO_EMAIL`, `RESERVATION_FROM_EMAIL`, `RESEND_API_KEY` from env; never log secrets. Return generic errors.

- [ ] **Step 4: Implement form and map**

Client form uses react-hook-form + zodResolver; fields per spec; success/error state; fallback phone. MapCard shows static/placeholder until “Karte laden”, then creates OSM iframe; “Route planen” opens Google Maps; no iframe before click.

- [ ] **Step 5: Run tests and build**

Run: `pnpm vitest run src/lib/validation/reservation.test.ts src/app/api/reservation/route.test.ts src/components/visit/visit.test.tsx && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/[locale]/besuch src/components/visit src/lib/validation src/lib/rate-limit.ts src/lib/email.ts src/app/api/reservation
git commit -m "feat: add reservation form and Resend handler"
```

### Task 11: About and Contact pages

**Files:**
- Create: `src/app/[locale]/ueber-uns/page.tsx`, `src/app/[locale]/kontakt/page.tsx`, `src/components/about/*`, `src/components/contact/*`, tests.

**Interfaces:**
- Consumes: site config, messages, images.
- Produces: story/values page, contact page with phones, address, hours, directions, reservation CTA.

- [ ] **Step 1: Write failing tests**

Test: about renders 3 values, no invented awards/years; contact renders both phone numbers, address, hours, map/directions CTA; no general contact form.

- [ ] **Step 2: Implement pages**

Keep copy truthful; use placeholder content marked “Prototyp” only if not final. No fake testimonials.

- [ ] **Step 3: Run tests and build**

Run: `pnpm vitest run src/components/about src/components/contact && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/ueber-uns src/app/[locale]/kontakt src/components/about src/components/contact
git commit -m "feat: add about and contact pages"
```

### Task 12: Legal and allergen pages

**Files:**
- Create: `src/app/[locale]/impressum/page.tsx`, `datenschutz/page.tsx`, `allergene/page.tsx`, `src/components/legal/*`, tests.

**Interfaces:**
- Consumes: allergen legend, site config, messages, content TODO markers.
- Produces: Impressum/Datenschutz placeholders with explicit TODO warnings; allergen page with A–N + 1–13 legend and missing-code note.

- [ ] **Step 1: Write failing tests**

Test: allergen legend renders all codes; H/I duplicate note and sulfite note visible; Impressum/Datenschutz show “Platzhalter – vor Launch ersetzen” and do not expose private data; pages are localized.

- [ ] **Step 2: Implement legal content**

Use `docs/allergen-launch-checklist.md` and `docs/source/allergen-legend.md`. German is authoritative; EN/VI translations. Do not invent legal entity/VAT data; use placeholder markers.

- [ ] **Step 3: Run tests and build**

Run: `pnpm vitest run src/components/legal && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/impressum src/app/[locale]/datenschutz src/app/[locale]/allergene src/components/legal
git commit -m "feat: add legal and allergen pages with placeholders"
```

### Task 13: SEO, schema, sitemap, robots, OG, analytics

**Files:**
- Create: `src/lib/seo.ts`, `src/components/seo/JsonLd.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/[locale]/opengraph-image.tsx`, tests.
- Modify: page metadata exports; `src/app/[locale]/layout.tsx`.

**Interfaces:**
- Produces: per-page localized metadata; Restaurant JSON-LD with Sushi/Japanese/Vietnamese/Asian; hreflang de/en/vi; sitemap; robots; OG images.

- [ ] **Step 1: Write failing SEO tests**

Test: home title includes “3S Sushi Leipzig” and sushi; schema has address/phone/hours/servesCuisine; hreflang includes de/en/vi; sitemap includes all public routes; no fake aggregateRating.

- [ ] **Step 2: Implement SEO**

Use `generateMetadata` per page/locale; canonical based on `NEXT_PUBLIC_SITE_URL` (fallback localhost); JSON-LD with `inLanguage`; no Google Maps/Google Fonts runtime. Add Cloudflare Web Analytics in layout (cookie-less) if package installed.

- [ ] **Step 3: Run tests and build**

Run: `pnpm vitest run src/lib/seo.test.ts && pnpm typecheck && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/lib/seo.ts src/components/seo src/app/sitemap.ts src/app/robots.ts src/app/[locale]/opengraph-image.tsx src/app/[locale]/layout.tsx
git commit -m "feat: add localized SEO, schema, sitemap, and analytics"
```

### Task 14: E2E, accessibility, and CI

**Files:**
- Create: `e2e/phase1.spec.ts`, `.github/workflows/ci.yml` (if GitHub remote exists), `src/test/axe.ts` (if needed).
- Modify: `package.json` scripts.

**Interfaces:**
- Consumes: running app at `PLAYWRIGHT_BASE_URL`.
- Produces: E2E smoke suite across DE/EN/VI; axe checks; CI running typecheck/lint/unit/build.

- [ ] **Step 1: Write E2E tests**

Test: home/menu/visit/legal load at 390px and 1440px in all 3 locales; theme toggle persists; menu search/variant; reservation form validation; map not loaded before click; no horizontal overflow; axe on home/menu/visit at both viewports.

- [ ] **Step 2: Add CI**

Run `pnpm verify`; Playwright with `pnpm build && pnpm start` on CI; upload reports. If no GitHub remote, document local command and skip workflow file.

- [ ] **Step 3: Run verification**

Run: `pnpm verify && pnpm test:e2e`
Expected: PASS; attach report summary.

- [ ] **Step 4: Commit**

```bash
git add e2e .github/workflows/ci.yml package.json playwright.config.ts
git commit -m "test: add E2E and accessibility checks"
```

### Task 15: Production preview, QA, decisions, and progress artifact

**Files:**
- Modify: `docs/decisions.md`, `docs/content-todo.md`, `README.md`
- Create: `docs/qa/phase-1-report.md` (if not present)
- External: progress artifact URL/status.

**Interfaces:**
- Consumes: all prior tasks.
- Produces: deploy preview (if DigitalOcean/CI access) or local production build; updated decision log/TODO; progress artifact updated to final tasks/tests.

- [ ] **Step 1: Build production locally**

Run: `pnpm build && pnpm start`
Expected: app serves; smoke-check home/menu/visit in DE/EN/VI.

- [ ] **Step 2: Deploy preview if access exists**

If DigitalOcean/CI access available, deploy a preview and record URL; otherwise record “chưa deploy — thiếu quyền/domain” in `docs/qa/phase-1-report.md`. Do not push to git without approval.

- [ ] **Step 3: Final verification**

Run: `pnpm verify` and `pnpm test:e2e`; record exact output in `docs/qa/phase-1-report.md`. Check no secrets in build/client: `grep -R "RESEND_API_KEY" .next/static` returns nothing sensitive.

- [ ] **Step 4: Update decisions/TODO**

Append new decisions from implementation to `docs/decisions.md`; mark resolved TODOs; leave blockers (domain, email, legal data, VI review, real photos, H/I/sulfite confirmation) open.

- [ ] **Step 5: Update progress artifact**

Update the artifact with phase status, tasks, test results, preview URL, open blockers. Artifact is the single source for the user’s latest progress.

- [ ] **Step 6: Commit docs (not push)**

```bash
git add docs/decisions.md docs/content-todo.md docs/qa/phase-1-report.md README.md
git commit -m "docs: record phase 1 decisions, QA, and open content items"
```

---

## Workflow Map

| Wave | Parallel tasks | Shared-file owner |
|---|---|---|
| 0 | Task 1 | Integrator |
| 1 | Task 4 extraction draft, Task 5 extraction draft, prototype copy audit, legal outline | Each draft file only |
| 2 | Task 2, Task 3, Task 6, Task 7 (sequential order: 2→3→6→7) | Integrator |
| 3 | Task 4 final, Task 5 final, Task 8, Task 9, Task 10, Task 11, Task 12 | Page agents own disjoint routes/components |
| 4 | Task 13, Task 14, independent reviewers | Integrator for layout/metadata |
| 5 | Task 15 | Integrator |

**Review gates:** After Wave 3 and Wave 4, dispatch fresh reviewers per `superpowers:requesting-code-review`; apply `superpowers:receiving-code-review` before changing code. Before any “done” claim, run `superpowers:verification-before-completion` and paste command output into the QA report.

**TDD:** Each task writes the failing test first, runs it, implements minimal code, runs it again. No task is complete without its tests. Data/content tasks use validation tests instead of UI tests where appropriate.

**Progress artifact:** Create it before Wave 0 (plan snapshot) and update after each wave. It must show: phase status, completed/in-progress/blocked tasks, test/build status, preview link, open content TODOs, and decision log link. Do not claim a task is done until the verification command passes.

## Self-Review

- **Spec coverage:** Every section of the spec §3–§19 maps to a task: menu/data (4–5, 9), i18n (6), dark/theme (2, 7), reservation (10), map (10), legal/allergen (12), SEO (13), tests (14), deploy/artifact (15).
- **Step scan:** Each task has a failing test, implementation, verification, commit. Data tasks use schema tests. No step says “handle edge cases” without a named case.
- **Type consistency:** `Locale`, `Localized`, `MenuItem`, `MenuVariant`, `AllergenCode`, `getOpenStatus`, `formatPriceCents` are defined once in Tasks 1–3 and used consistently later.
- **Review Focus:** Five failure modes are covered by tests in Tasks 2, 5, 6, 9, 10.
- **Proportion:** Plan stays at interfaces/tests; implementation bodies are left to the implementer.
