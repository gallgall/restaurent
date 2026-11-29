# Wave 3 review – pages

- **Ngày:** 2026-11-29
- **Reviewer:** independent workflow reviewer
- **Verdict:** Pass with minor issues; no high-severity defects.
- **Scope:** Home, Menu, Visit/Reservation, About/Contact, Legal/Allergen.

## Verified

- Phase 1 scope: no ordering/accounts/loyalty, no vegan filter, no general contact form, no fake reviews.
- Menu data: 49 main items / 175 variant objects (146 selectable), 115 sushi / 131 variants; Pa5/Pa7 650; P/Pa names; Special Rolls 4=650/8=750; Temaki/F5; items 3/9 variant allergens; 6/47/86 fallback; no invented data.
- Reservation: date window/lead time/hours/party/privacy/honeypot/timing/rate limit; Resend env handling; key not exposed.
- Legal/allergen: placeholders, H/I + sulfite notes, no sensitive personal data.
- `pnpm typecheck`, `pnpm lint`, `pnpm test` (18 files / 109 tests) passed. Build was not run by reviewer.

## Issues and resolution

| ID | Severity | Issue | Resolution |
|---|---|---|---|
| W3-01 | Medium | Privacy copy claimed localStorage stores language, but next-intl set `NEXT_LOCALE` cookie | Set `localeCookie: false`; language in URL; privacy copy updated (D-033). |
| W3-02 | Low | English legal URLs in spec (`/en/imprint`, `/en/privacy`, `/en/allergens`) differed from routing (`/en/impressum`, `/en/datenschutz`, `/en/allergene`) | Chose German legal slugs under every locale; spec updated (D-034). |
| W3-03 | Low | Home “Route planen” used Google Maps search, not directions | Changed to `/maps/dir` (D-035). |
| W3-04 | Low | Home Visit section lacked the click-to-load map required by spec §6.2 | Added existing MapCard to VisitTeaser (D-035). |
| W3-05 | Low | Signature card `aria-label` hid visible name/description/price; index exposed | Removed overriding aria-label; index `aria-hidden` (D-035). |
| W3-06 | Low | tel: links were national on Contact/About/Allergen, international on Visit | Shared `toTelHref` used everywhere (D-035). |
| W3-07 | Build | API route exported `runtime = "nodejs"`, incompatible with `cacheComponents` | Removed; default Node runtime; `pnpm verify` passes (D-035). |

## Non-blocking observations

- Signature cards are text-only until approved dish photos exist; acceptance still needs 4–8 real signature photos before launch.
- Hero uses a 16:10 stock image vs 16:9 spec; can adjust in design polish.
- Sushi category headings omit printed piece counts; item rows show variant counts.
- Per-page metadata/canonical/hreflang and E2E/axe are Wave 4 (Tasks 13–14).
- Footer language switch/mobile bottom bar and some German-only aria labels are shared-shell gaps, not Wave 3 regressions.
- Some Wave 2 images are unreferenced; Zod menu schemas are not invoked by tests (manual shape checks used).
