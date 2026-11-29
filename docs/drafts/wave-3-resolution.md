# Wave 3 resolution

All reviewer issues in `docs/drafts/wave-3-review.md` are resolved or explicitly deferred.

- **W3-01:** `localeCookie: false` in `src/i18n/routing.ts`; privacy copy now says language is in URL, localStorage only theme.
- **W3-02:** German legal slugs under all locales; spec §5 updated; decision D-034.
- **W3-03:** Home maps links use `https://www.google.com/maps/dir/?api=1&destination=...`.
- **W3-04:** `VisitTeaser` now renders `MapCard` (click-to-load OSM) on the home page.
- **W3-05:** Signature `Link` no longer overrides its accessible name; index is `aria-hidden`.
- **W3-06:** Shared `src/lib/phone.ts` `toTelHref`; Contact/About/Allergen/Header/MobileNav/Footer/Home use it.
- **W3-07:** Removed route-level `runtime` export; `pnpm verify` passes.
- Home tests updated for the added map and international tel links.

**Verification:** `pnpm verify` passes; 18 test files / 109 tests; build routes include all public pages and `/api/reservation`. Public route smoke test: `/`, `/speisekarte`, `/besuch`, `/ueber-uns`, `/kontakt`, `/impressum`, `/datenschutz`, `/allergene` and EN/VI equivalents return 200.
