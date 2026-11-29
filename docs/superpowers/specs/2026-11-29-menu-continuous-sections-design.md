# Continuous menu with two hero sections — design

- **Date:** 2026-11-29
- **Status:** Accepted
- **Scope:** Menu page only
- **Owner decisions:** One continuous list split into Sushi and Vietnamese Kitchen sections, each with a uniform hero; no cuisine switch; collapsed search; flat emoji chip rail; no green ticker above search; formal fresh/flavour slogan.

## Intent

The menu is currently two tabs behind a pill switch. The owner dislikes the switch and finds the page monotonous. The new menu is one scroll with two photographic sections, a compact page head, and a quiet search that only appears on demand.

## Goals

- One continuous menu, two clearly separated sections, two visually identical heroes.
- Keep every dish, price, variant, allergen, category anchor, SEO h1 and the reservation band.
- One global search across both menus; no cuisine-level switch or tablist.
- Search stays collapsed to a single icon until tapped; the chip rail stays compact and flat.
- Replace the category group labels with one flat chip rail using a per-category emoji.
- Keep the page light on assets: reuse `signature-deluxe.jpg` and `pho.jpg`.

## Non-goals

- Per-item photos in menu rows.
- New menu data, prices or item order.
- A new route or query state for the selected cuisine.
- Changing the home page or reservation flow.

## Approach chosen

**Continuous two-section menu (owner’s request).** Menu covers and editorial tabs are dropped: covers still hide one menu behind a choice, and tabs keep the switch.

## Design

### Page structure

1. Compact page head (server-rendered, always present):
   - eyebrow: existing “Sushi first” copy;
   - `h1`: existing “Sushi & Food Menu”;
   - slogan (replaces `menu.intro`): **DE „Frisch gerollt, frisch gekocht – jeden Tag.“ / EN “Freshly rolled, freshly cooked — every day.” / VI “Cuộn tươi, nấu mới – mỗi ngày.”**;
   - small text link to the localized allergen page (`menu.allergens`), not an icon.
2. Sticky toolbar (inside `MenuExplorer`, above the first hero):
   - collapsed search button (magnifier) + flat chip rail with emoji;
   - no always-visible input, count or allergen text;
   - no green ticker above it (remove the menu-page ticker).
3. Sushi section hero (`h2`, uniform hero treatment), then sushi categories/items.
4. Vietnamese Kitchen section hero (`h2`, same treatment), then kitchen categories/items.
5. Existing price/allergen footnote and `ReserveBand`.

No ticker on the menu page.

### Heroes

Both heroes use the same component and identical treatment:

- full-bleed image band, `min-h-[280px]` mobile / `min-h-[340px]` from `sm`;
- dark gradient, `Container` content aligned bottom;
- kicker (`01 · Sushi`, `02 · Vietnamese Kitchen`), `h2`, count (`115 dishes` / `49 dishes`), one short intro line; the kitchen title may wrap at 360px, so both heroes share the 280px mobile floor to stay equal;
- visible `Symbolbild` badge; localized alt starts with the localized “Symbolbild” prefix;
- images: `signature-deluxe.jpg` (sushi) and `pho.jpg` (kitchen); both already local and credited.

The sushi hero and kitchen hero must use the same height, padding, title size, count style and intro style.

### Sticky toolbar

- A single compact row:
  - a 40px search button (magnifier), `aria-label` from `menu.search`;
  - a horizontally scrollable, **flat** chip rail: all categories in data order (sushi categories then kitchen categories), **no “Sushi”/“Kitchen” labels and no divider**;
  - each chip has an emoji + label; emoji is `aria-hidden`; active chip uses the ink fill.
- No allergen icon here; the allergen link lives in the page head.
- The toolbar is sticky under the 78px header.
- On desktop the chip rail may scroll horizontally; no extra rows.

### Search interaction

- Default: only the magnifier button; no input, count or chips hidden.
- Tap the magnifier: replace the chip rail with one full-width input, the live result count and a close button; focus the input.
- Type: filter both menus by dish name; the visible categories/chips are not shown while the input is open.
- Close (X or Escape): clear the query and restore the chip rail and the full menu.
- No lime border on the input; use the neutral line color. The count is muted, not lime.
- The search button exposes `aria-expanded` and `aria-controls`; the input has an accessible label; the close button is labelled.

### Search results and sections

- Initial count: 164 dishes (115 sushi + 49 kitchen).
- A section with no matching items hides its hero and list; the compact page head and h1 stay.
- If nothing matches, show one global empty state.
- Section heroes show the section total (115/49), not the filtered count; the input shows the filtered count.
- Category headings stay `h2`; item names stay `h3`; page `h1` stays outside the sections.

### Category emoji map

| Group | Category ID | Emoji |
|---|---|---|
| Sushi | sushi-menus | 🍱 |
| Sushi | maki | 🍣 |
| Sushi | inside-out | 🍥 |
| Sushi | crunchy-inside-out | 🍤 |
| Sushi | sashimi | 🐟 |
| Sushi | nigiri | 🍣 |
| Sushi | panierte-big | 🍤 |
| Sushi | panierte-mini | 🥟 |
| Sushi | special-rolls | ✨ |
| Sushi | fire-special-nigiri | 🔥 |
| Sushi | temaki | 🌯 |
| Kitchen | vorspeisen | 🥟 |
| Kitchen | salate | 🥗 |
| Kitchen | suppen | 🍲 |
| Kitchen | teriyaki | 🍗 |
| Kitchen | poke-bowl | 🥣 |
| Kitchen | wok-gerichte | 🍚 |
| Kitchen | nudelsuppen | 🍜 |
| Kitchen | nudelsalate | 🥢 |
| Kitchen | gebratene-nudeln | 🍝 |
| Kitchen | gebratener-reis | 🍛 |

Fallback for unknown IDs: 🍽️. Duplicates are acceptable; labels carry the meaning.

### Components and tests

- Remove `MenuTabs` and tab state; delete its tests.
- `MenuExplorer` owns query/open state, renders the sticky toolbar, the two heroes/lists and the empty state.
- Add a `MenuHero` component with the shared uniform treatment; pass localized kicker/title/intro/count/alt.
- Extend menu copy for section titles/intros/alt/count labels and emoji map.
- Page head becomes a compact menu-specific block; it stays server-rendered so the h1 always exists.
- Update `menu.test.tsx`: both sections visible without tabs; global search; no tab/arrow tests; update “pho”/“3S” counts; allergens link in page head.
- Update menu E2E: both section headings, no tabs, global search, both hero images load (`naturalWidth > 0`), existing axe/overflow checks.
- Add decision D-044 and update QA/progress counts.

## Verification

- `pnpm verify` passes.
- `pnpm test:e2e` passes with updated menu tests, six axe runs, 390/1440 overflow checks, a 360px hero-parity check and a category-anchor offset check.
- Manual screenshots: two uniform heroes, flat emoji chips, collapsed search; search “pho” hides the sushi section and shows only kitchen results.
