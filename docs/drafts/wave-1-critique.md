# Wave 1 completeness critique — 3S Sushi phase 1

**Date:** 2026-11-29
**Reviewer role:** completeness critic (read-only)
**Scope:** `docs/drafts/main-menu.json`, `docs/drafts/sushi-menu.json`, `docs/drafts/prototype-audit.md`, `docs/drafts/legal-outline.md` against `docs/source/menu-source.txt`, `docs/source/sushi-menu-source.txt`, `docs/source/allergen-legend.md`, `docs/decisions.md`, `docs/content-todo.md`, `docs/menu-inventory.md`, and the phase-1 plan.

**Method:** parsed both JSON files, validated every required field and allergen code, recomputed category/item/variant counts, diffed sushi IDs and allergen sets against the source extract, scanned every DE/EN/VI name and description for empty or untranslated values, and checked the legal outline against D-011, D-028, and the allergen launch checklist. No draft was modified.

## Verdict

The drafts are **valid, structurally complete, and faithful to the source prices and allergen codes**. No JSON error, missing required field, invalid allergen code, invented price, or reversed Special Rolls column was found.

They are **not ready to integrate as-is**:

- **High:** the sushi draft silently drops the entire Temaki section (6 source items).
- **High:** two main-menu items carry allergens only at variant level, which the planned UI fallback would hide behind “Allergene auf Anfrage”.
- **Medium:** raw variant count (175) differs from the plan’s 146 because 29 single-price items get synthetic “Standard” variants.
- **Medium:** legal Datenschutz is only partly updated for D-028 (DigitalOcean yes; Cloudflare as CDN/DNS processor missing; other D-028 services unassessed).
- **Medium:** allergen coverage is thin and the gaps are not itemized anywhere (54/109 sushi items and 3/49 main items have no code at all).

## Check results

| Check | Result | Evidence |
|---|---|---|
| JSON validity | **Pass** | Both files parse as UTF-8 JSON. |
| Required fields | **Pass** | All 49 + 109 items have `id`, `categoryId`, `nameDe/En/Vi`, `descriptionDe/En/Vi`, `allergens`, `variants`; all 20 categories have `id`, `nameDe/En/Vi`, `order`, `group`; all variants have `id`, `labelDe/En/Vi`, `priceCents`, `allergens`. No empty strings. |
| Main menu categories | **Pass** | 10/10, orders 1–10. |
| Main menu base items | **Pass** | 49/49; all source numbers 1–9, 30–33, 40–47, 50–55, 60–65, 70–76, 77–78, 79–81, 82–84, 86 present. |
| Main menu variants | **Mismatch, explained** | 175 variant objects = 146 selectable variants (20 multi-option items) + 29 synthetic `standard` variants (single-price items). The plan’s “146 variants” counts only the selectable ones. |
| 3S Salat / 3S Spezial-Soße | **Pass** | Item `32` is `3S Salat` (“Leo Salat” removed); item `75` is `3S Spezial-Soße`. No “Leo” left. |
| Allergen codes only from legend | **Pass** | 0 invalid codes across item and variant arrays; all are `A–N` or `1–13`. Known source typos (`Piltze`, `Titanic`, `Gürke`, `Flugfisch-Kaviar`, `Spizilsoßen`, `Tufu`, `9.Japan Gyoza`, `Fleich`, `18.90`, `14,9`) are normalized. |
| Sushi categories | **Draft follows plan, source differs** | Draft 10/10 with `group: "sushi"`; source has 11 sections because Temaki is absent from the draft. |
| Sushi items | **Gap** | Draft 109; source 115 (109 + Te1–Te6). Plan/inventory say “~108” because inventory omits Temaki and counts only F1–F4, while the source and draft include F1–F5. |
| P / Pa naming | **Pass** | `panierte-big` = “Panierte Big Rolls” (P1–P7); `panierte-mini` = “Panierte Mini Rolls” (Pa1–Pa7), per D-021. |
| Pa5 / Pa7 price | **Pass** | Both `650`. |
| Special Rolls columns | **Pass** | All 16 Sp items have `4pcs = 650` and `8pcs = 750`, labels “4 Stk.” / “8 Stk.”; no reversal. |
| Sushi prices | **Pass** | Every draft price matches the source after normalizing `18.90 → 1890`, `14,9 → 1490`. |
| Translations present | **Pass** | Every item has non-empty DE/EN/VI name and description. |
| Obviously untranslated values | **1 gap** | S11 `descriptionVi` is English, identical to EN. Other identical names are proper nouns (Sake, Maki, California, 3S Roll, Salmon Love, Phở) and acceptable. |
| Legal Impressum placeholders | **Pass** | `[FEHLT]` for legal name/Rechtsform, email, representative, USt-IdNr., Handelsregister, § 18 MStV responsible person; `[PRÜFEN]` for Verbraucherstreitbeilegung. |
| Legal sensitive-data warning | **Pass** | Explicit “Không publish” list: ID/passport, birth date, IBAN, Steuernummer, signature, private contact, residence permit, health data; public USt-IdNr./Handelsregister only if they exist. |
| Datenschutz placeholders | **Pass** | `[FEHLT]` controller/email; `[PRÜFEN]` for AVV/DPA, retention, analytics, § 25 TDDDG. |
| H/I, sulfite, missing-code caveats | **Pass** | H/I both “Schalenfrüchte” with confirmation note; sulfite 12 vs LMIV allergen note; “Allergene auf Anfrage” fallback; cross-contamination and allergen-folder notes. |
| D-028 hosting update | **Partial** | Vercel has been replaced by DigitalOcean and Cloudflare Web Analytics, but Cloudflare as CDN/DNS processor is missing; Sentry/UptimeRobot/R2/GitHub Actions are not assessed. |
| Prototype copy audit | **Pass with one stale recommendation** | Safe strings, owner-confirmation strings, drop list, asset/font notes, interaction pitfalls, and component split are present and useful. Font recommendation conflicts with D-025. |

## Counts and coverage

| Metric | Main menu | Sushi menu |
|---|---:|---:|
| Categories | 10 | 10 (source: 11) |
| Base items | 49 | 109 (source: 115) |
| Variant objects | 175 | 125 |
| Selectable variants | 146 | 125 (16 items × 2 sizes + 93 single) |
| Variants labelled “Standard” | 29 (synthetic for single-price items) | 19 (others carry “8 Stk.”, “6 Stk.”, etc.) |
| Items with item-level allergens | 44/49 | 55/109 |
| Items with allergens only at variant level | 2 (3, 9) | 0 |
| Items with no allergen code anywhere | 3 (6, 47, 86) | 54/109 |
| Price range | 3,50–16,90 € | 3,20–45,00 € |

The 54 sushi items without any code are S2–S6, S9–S13, M8–M21, U1–U16, C1–C7, Sa1–Sa5, N12, and Pa7. This matches the source PDF (the source itself has no codes there), so the draft is faithful; it is a data-coverage gap, not an extraction error.

## Issues, ranked

### C-01 — High — Temaki section and 6 items missing from the sushi draft

**File:** `docs/drafts/sushi-menu.json`

The source PDF page 6 contains a `Temaki` section with six items:

- Te1 Maguro Temaki — 5,90 €
- Te2 Sake Temaki — 4,90 €
- Te3 California Temaki — 4,60 €
- Te4 Salmon Skin Temaki — 4,90 €
- Te5 Tamago Temaki — 4,60 €
- Te6 Inari Avocado Temaki — 4,60 €

The draft has no `Te` IDs, no Temaki category, and no mention in `docs/content-todo.md`. `docs/decisions.md` has no decision excluding Temaki. The “10 categories / ~108 items” target in the plan and inventory appears to be derived from the inventory table, which also omits Temaki (and counts only F1–F4 while the source has F1–F5). This is a silent content loss of 6 source items.

**Required action:** either add the Temaki category and Te1–Te6 (then 11 categories, 115 items, 131 variants) or record an explicit scope decision and content-todo entry explaining the omission. Reconcile `docs/menu-inventory.md`, the plan’s `~108 items / 10 categories`, the Wave 2 QA report’s “109 items”, and the Task 5 test that hardcodes 10 sushi categories. Because the source is the canonical data source (D-004/D-020), adding Temaki is the safer default unless the owner explicitly excludes it.

### C-02 — High — Variant-only allergens on main-menu items 3 and 9 would be hidden by the planned fallback

**File:** `docs/drafts/main-menu.json`

Items `3` (Sommerrollen) and `9` (Japan Gyoza) have `allergens: []` at item level, while their allergens live only on variants:

- 3A Tofu: `["E","F"]`, 3B Hähnchen: `["E"]`, 3C Garnelen: `["A","E"]`
- 9A Fleisch: `["B"]`, 9B Veggie: `["A"]`

Every other coded main-menu item stores codes at item level. The plan’s Task 9 test and the menu UI rule say an item with `allergens: []` shows “Allergene auf Anfrage”. If implemented literally, the two items with known variant codes would show the fallback instead of their codes. The current `MenuVariant` schema does support `allergens`, so the data can be preserved, but the display and test contract must be explicit.

Also verify the Sommerrollen codes with the owner before publication: tofu marked `E` (crustaceans) and chicken marked `E` are implausible and may be a source-layout/extraction artifact. Do not guess a correction.

**Required action:** define the display rule as “show item-level codes; if empty, show the selected variant’s codes; only show ‘Allergene auf Anfrage’ when both are empty”. Add tests for items 3 and 9. Add the Sommerrollen code anomaly to the owner-confirmation list.

### C-03 — Medium — Variant count 175 vs plan/inventory 146

**File:** `docs/drafts/main-menu.json`

The draft contains 175 variant objects, not 146. The difference is fully explained: 20 multi-option items contribute exactly 146 protein/size choices, and 29 single-price items each get a synthetic `standard` variant. This matches the plan’s test that every item has at least one variant and every variant has a positive price, but it contradicts the literal “146 variants” in the plan, inventory, and QA report.

**Required action:** document the two meanings (“selectable variants” vs “variant objects”) and align the plan/test/docs. Recommended assertion: 175 total variants and 146 non-`standard` variants. The UI should not render a one-option selector for the 29 `standard`-only items.

### C-04 — Medium — Legal Datenschutz is only partially updated for D-028

**File:** `docs/drafts/legal-outline.md`

The outline has correctly moved hosting from Vercel to DigitalOcean and analytics from Vercel Analytics to Cloudflare Web Analytics. However, D-028 names **DigitalOcean, Cloudflare, Resend** as processors, and the numbered Datenschutz section only mentions Cloudflare under “Webanalyse”. Cloudflare DNS/CDN/proxy also processes IP addresses and request metadata and needs its own processing entry (purpose, Art. 6(1)(f), AVV/DPA, SCC/DPF). D-028’s other services — Sentry (error data/IPs), UptimeRobot (monitoring), Cloudflare R2 + restic (backups of server/app data), and GitHub Actions (CI) — are not assessed. The launch checklist also mentions only DigitalOcean, Cloudflare, Resend, analytics, and OSM.

**Required action:** add a Cloudflare CDN/DNS entry, confirm which of Sentry/UptimeRobot/R2/GitHub Actions are active, and add processor/AVV entries or a “no personal data” justification for each. Resolve “Cloudflare Web Analytics oder Plausible” to the chosen tool. This remains a legal-review item, not a Wave 1 data blocker, but it must be complete before launch.

### C-05 — Medium — Allergen coverage gaps are not itemized in content-todo

**File:** `docs/content-todo.md`

The generic bullet “Rà các món không có mã” does not record the scale of the gap. The draft and source leave 54 of 109 sushi items with no allergen code at all, and 3 of 49 main items (6, 47, 86) with no code. Two more main items (3, 9) have codes only on variants. D-011 explicitly permits “Allergene auf Anfrage” for phase 1, so this is not a reason to invent data, but it is a launch and online-ordering risk that should be tracked per item.

**Required action:** add a per-item gap list (IDs and categories) to `docs/content-todo.md` for owner confirmation, or state explicitly that the owner accepts “auf Anfrage” for those items. The menu UI test must cover the fallback for items 6, 47, and 86, and the variant rule from C-02.

### C-06 — Low — S11 Vietnamese description is untranslated

**File:** `docs/drafts/sushi-menu.json`

`S11` (`Tori Menü`) has `descriptionVi` exactly equal to `descriptionEn`: “6 Yakitori Big Rolls, 2 Tori Maki, 8 Tori Inside Out”. This is English, not Vietnamese. Other DE/EN/VI-identical names are proper nouns or dish names and are acceptable; this is the only full description that is untranslated.

**Required action:** translate S11 while keeping the dish names, e.g. along the lines of the S13 Vietnamese style (“6 cuộn lớn Yakitori, 2 Tori Maki, 8 Tori cuộn ngược” — wording subject to owner review).

### C-07 — Low — Prototype audit font recommendation conflicts with D-025

**File:** `docs/drafts/prototype-audit.md`

The audit says to copy WOFF2 files to `public/fonts/` via `next/font/local` and “prefer local”, calling `next/font/google` a “build-time fetch [that] ignores these files”. D-025 (accepted) chose `next/font/google` with build-time self-hosting and no runtime Google Fonts; Wave 2 implemented that, and `public/fonts/` is intentionally empty. The stale plan Task 2 still has the same copy-fonts step. Following the audit in Wave 3 would cause rework and contradict an accepted decision.

**Required action:** update the audit and plan Task 2 to D-025; keep the Bricolage OFL attribution note, which remains valid.

### C-08 — Low — Unlisted source anomalies are preserved without owner-review tracking

**File:** `docs/drafts/sushi-menu.json`

The draft correctly preserves the source, but several anomalies are not in the content-todo typo/review list:

- S12 lists “2 Nigiri Sake” twice.
- S4 “Kali Maki” and S1 “Kamayo Maki” may be typos for Kappa/Kampyo (the menu has M13 Kappa and M19 Kampyo).
- M19 Kampyo is described as “Kürbis” (pumpkin); kampyō is dried gourd.
- S11 says “6 Yakitori Big Rolls” although P1–P7 are the “Panierte Big Rolls” category.
- The Sommerrollen variant codes noted in C-02.

**Required action:** add these to the owner-confirmation/typo list in `docs/content-todo.md`; do not silently change names or ingredients without confirmation.

### C-09 — Low — Plan routing references still say `middleware.ts` despite D-026

**File:** `docs/superpowers/plans/2026-11-29-3s-sushi-phase-1-production.md`

D-026 (accepted) and the completed Wave 2 implementation use `src/proxy.ts` for Next 16 locale routing. The plan’s file tree (line 86) and Task 6 still create/stage `src/middleware.ts`. This is outside the four Wave 1 drafts but will mislead Wave 3/4 agents if left unchanged.

**Required action:** update the plan file tree and Task 6 to `src/proxy.ts`.

## Non-blocking observations

- The JSON shape is the extraction shape (`nameDe/nameEn/nameVi`, flat descriptions), not the final `src/content` schema (`name: { de, en, vi }`). Wave 3 Task 4/5 must convert it; this is expected, not a defect.
- Categories carry no `intro`/description field, while the prototype’s `menu-data.js` category shape had `intro`. The plan’s `MenuCategory` schema does not require an intro, so this is only a gap if the final menu design keeps category intro copy. Decide before Task 9.
- Item 3 (Sommerrollen) is modeled as one base item with three protein variants, which is correct for the source layout; its base description (“Reisfadennudeln und Gemüse”) does not describe the meat/shrimp variants, same as the source. This is acceptable source fidelity, not a draft error.
- All prices in the drafts are integer cents and match the source; no floating-point or comma-decimal values remain.

## Recommended gate

Do not start Wave 3 menu integration until:

1. C-01 is resolved by an explicit decision (add Temaki or document exclusion) and the plan/inventory counts are reconciled.
2. C-02 has an agreed item/variant allergen display rule and tests.
3. C-03 has an agreed variant-count definition.

C-04 and C-05 can proceed in parallel but must be closed before launch; C-06 to C-09 are cleanup items.
