# Wave 4 review – SEO + E2E

- **Ngày:** 2026-11-29
- **Reviewer:** independent workflow reviewer
- **Verdict:** **Not ready to sign off (blocking axe failures).** SEO implementation is correct across all 24 public URLs; E2E coverage is substantive, but `pnpm test:e2e` fails 6/49 tests with real WCAG 2.1 AA accessibility violations.
- **Scope:** Task 13 (metadata, canonical/hreflang, Restaurant JSON-LD, sitemap, robots, OG) and Task 14 (Playwright/axe, CI); phase-1 scope, secrets, third-party runtime services.
- **Working tree:** Wave 4 changes uncommitted at review time (`playwright.config.ts`, new `e2e/`, `.github/`, `src/lib/seo*`, `src/components/seo/`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/[locale]/opengraph-image.tsx`, per-page `generateMetadata`).

## Commands run

| Command | Result |
|---|---|
| `pnpm typecheck` | Pass |
| `pnpm lint` | Pass |
| `pnpm test` | Pass — 20 files / 128 tests |
| `pnpm build` | Pass — 41 static pages; sitemap/robots/OG routes generated |
| `pnpm verify` | Pass (typecheck + lint + unit tests + build) |
| `pnpm test:e2e` | **Fail — 43 passed, 6 failed; exit 1** (all six axe tests) |

Manual HTTP checks against a local server (all 24 public routes, DE/EN/VI):

- Every route has exactly one `<meta name="description">`, one `<link rel="canonical">`, and three `alternate` hreflang links (de/en/vi).
- Sitemap has exactly 24 URLs (8 pages × 3 locales), with xhtml hreflang alternates, and contains no `api`/private route.
- `/opengraph-image`, `/en/opengraph-image`, `/vi/opengraph-image` return 200 `image/png` at 1200×630; Vietnamese diacritics render correctly.
- Home JSON-LD (DE/EN/VI) has the required Restaurant fields and localized `url`, `hasMenu`, `image`, `inLanguage`; no `aggregateRating` or `review`.
- Unknown locale (`/fr`, `/fr/menu`) returns 404; `/de/...` redirects to the unprefixed German URL.
- `.next/static` contains no `RESEND_API_KEY`, no `re_...` key, and no Google Fonts/Maps runtime references.

## Verified

- **Metadata:** per-page localized titles/descriptions match spec §11 patterns for home/menu/visit; canonical URLs are locale-correct; EN/VI paths (`/en/menu`, `/vi/thuc-don`, `/en/visit`, `/vi/ghe-tham`, etc.) and German legal slugs under every locale (`/en/impressum`, `/vi/datenschutz`, `/vi/allergene`) follow D-034.
- **JSON-LD:** `Restaurant` with name, PostalAddress (Lützner Str. 133, 04179 Leipzig, DE), telephone, priceRange €€, servesCuisine [Sushi, Japanese, Vietnamese, Asian], `acceptsReservations`, `hasMenu`, `geo`, `image`, `url`, daily `openingHoursSpecification` 12:00–22:00, and `inLanguage` matching the page. No fake ratings/reviews. `<` escaping in the JSON-LD script is implemented and tested.
- **Sitemap/robots:** all 8 public pages × 3 locales; no API route; robots allows crawling and points at the sitemap.
- **OG:** localized generated image per locale with correct absolute URL in `og:image`/`twitter:image`; dimensions and MIME type correct.
- **E2E coverage is substantive, not just page loads:** 200/lang/h1 for 24 routes; theme toggle persists across reload; mobile nav; no horizontal overflow at 390/1440 for all routes/locales; menu default Sushi tab, kitchen switch, search, Pa5/Pa7 pricing, Special Rolls 4/8 variant switching, item 6 fallback and item 3 variant allergens; reservation UI + API validation (past date, closed hour, party >12, privacy, honeypot/timing via unit tests); safe 503 fallback without real mail; API key not in HTML/client scripts; OSM iframe absent before click. No `test.skip`/`fixme`, no axe rule exclusions, no `expect.soft`; the failing assertions are real.
- **Phase-1 scope:** no ordering/checkout/accounts/loyalty, no vegan filter, no general contact form, no fake reviews/social links; no Google Analytics/`@vercel/analytics`; no Google Maps embed (OSM click-to-load + Google Maps links only); fonts self-hosted via build-time `next/font` (no runtime Google Fonts in the app); no secrets tracked (`git ls-files` only `.env.example`, keys empty).
- **SEO correctness is not faked:** `src/lib/seo.test.ts` covers URL normalization, all localized paths, canonical/hreflang, OG images, schema fields/no ratings, sitemap contents, robots; served HTML was also checked manually.

## Issues (ranked)

| ID | Severity | Issue | Evidence / required action |
|---|---|---|---|
| W4-01 | **High (blocking)** | `pnpm test:e2e` fails 6/49 tests: all axe WCAG 2.1 A/AA tests on home/menu/visit at 390px and 1440px fail with `label-content-name-mismatch` [serious] (WCAG 2.1 AA SC 2.5.3 — Label in Name). | **Two shared-component causes.** (1) `src/components/layout/SiteHeader.tsx:26` sets `aria-label="3S Sushi – Startseite"` while the visible link text is “3S Sushi” + “Leipzig · Neulindenau”; the accessible name does not contain the visible location text. This fails home and visit (1 node each); the label is also hardcoded German on EN/VI pages. Remove the override (visible text is already a fine link name) or include the full visible text/localize it. (2) `src/components/menu/AllergenCodes.tsx:52-54` sets an `aria-label` that expands codes ("Allergene & Zusatzstoffe: A Eier, …") while the visible text is just the code sequence (“A E F”); the name does not contain the visible sequence. This fails 38 visible allergen links on the menu page (39 nodes including the header). Put the visible codes first in the accessible name, or remove the `aria-label` and use visually hidden text/`abbr` appropriately. Re-run all axe tests after fixing; these are shared files, so the Wave 4 agent should have returned a change request to the integrator (Wave 5 must fix). Task 14 Step 3 expected PASS and spec §14 requires no serious axe errors; neither is met. |
| W4-02 | Medium | E2E runs against `pnpm dev`, not the production build. | `playwright.config.ts:30` uses `command: "pnpm dev"`; plan Task 14 Step 2 explicitly requires Playwright with `pnpm build && pnpm start` on CI. CI (`ci.yml:45-49`) builds via `pnpm verify` but then tests a dev server, so the standalone/production output, prerendered metadata, and production proxy behavior are not exercised. The dev-only Next 16 compilation bug also forced `workers: 1`. Use a production server in CI (or a documented decision to keep dev locally and start production in CI). |
| W4-03 | Medium (release prerequisite; not a code defect in the SEO module) | All SEO URLs currently resolve to `http://localhost:3000` because `NEXT_PUBLIC_SITE_URL` is unset at build time. | Verified in the current build: canonical, hreflang, JSON-LD `url`/`image`/`hasMenu`, sitemap `<loc>`s, robots `Sitemap:` and OG URLs all use the fallback. `getSiteUrl()` correctly honors the env (rebuilding with `NEXT_PUBLIC_SITE_URL=https://3s-sushi.example` produces correct sitemap URLs), so the code is right — but D-028 builds the deploy artifact in CI, and `NEXT_PUBLIC_SITE_URL` must be set in the CI/deploy build environment (it is baked into static sitemap/robots/pages). Domain is still an open content TODO; add this to the launch checklist and consider a build-time assertion that the production build is not on `localhost`. |
| W4-04 | Low | No cookie-less analytics is wired. | Spec §3 lists “analytics không cookie” in phase 1; plan Task 13 says add Cloudflare Web Analytics “if package installed”. There is no analytics package/beacon in `layout.tsx`, and no GA. This can be done at deploy via Cloudflare Web Analytics; confirm before launch or document the deferral. |
| W4-05 | Low | E2E does not assert served SEO output. | `src/lib/seo.test.ts` tests the pure builders, and manual checks pass, but no E2E test checks canonical/hreflang/JSON-LD/sitemap/robots in rendered HTML. A page losing `generateMetadata` or a proxy/static-output regression would not be caught. Optional: add a small E2E check (canonical + 3 hreflang + Restaurant JSON-LD type) for one DE, one EN and one VI route. |

## Non-blocking observations

- JSON-LD is rendered on the home page only (localized per locale); this satisfies the requirement, but moving it to the locale layout would give the Restaurant entity on every page if desired. `image` is the generated OG card, not a real restaurant photo; replace with an approved photo before launch if possible.
- Legal meta descriptions still say “Arbeitsstand/vor dem Launch zu vervollständigen”; legal content and meta must be finalized before launch (already tracked in `docs/content-todo.md`).
- Axe runs only on the German pages and dark theme; the component defects affect all locales, so fixing the two shared components covers them.
- `robots.txt` allows `/api/reservation` (no `Disallow: /api/`); harmless for a POST-only route, but conventional to disallow. `x-default` is not emitted in hreflang/sitemap; optional.
- The only runtime Google Fonts reference in the repo is `docs/progress/phase-1.html` (local progress dashboard), not the deployable site.
- Reservation success path is tested in unit tests with a mocked Resend call; the browser E2E intentionally asserts the safe 503 fallback when Resend is unconfigured (no real mail is sent). That is honest coverage, not a fake success.

## Suggested next action

Fix W4-01 in `SiteHeader.tsx` and `AllergenCodes.tsx`, rerun `pnpm test:e2e` until all 49 tests pass, switch the CI/E2E webServer to the production build (W4-02), and wire `NEXT_PUBLIC_SITE_URL` into the deploy build (W4-03) before Wave 5 sign-off.
