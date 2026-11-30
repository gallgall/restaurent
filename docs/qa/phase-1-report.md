# Phase 1 QA Report

## Wave 0 – 2026-11-29

- **Branch:** `feat/phase-1-production`
- **Node:** v22.23.5 (user-local at `~/.local/opt/node`)
- **pnpm:** 12.23.0 (corepack)
- **Next.js:** 16.4.6 (App Router, Turbopack)
- **React:** 19.3.0
- **TypeScript:** 5.9.3 strict
- **Tailwind CSS:** 4.3.3

### Commands and results

| Command | Result |
|---|---|
| `pnpm typecheck` | Pass |
| `pnpm lint` | Pass (prototype ignored) |
| `pnpm test` | Pass — 1 file, 2 tests |
| `pnpm build` | Pass — static `/` and `/_not-found` generated |
| `pnpm verify` | Pass (typecheck + lint + test + build) |

### Baseline scaffold

- `src/app/layout.tsx` minimal, no Google Fonts runtime.
- `src/lib/format.ts` — `formatPriceCents` with de/en/vi formatting; tests pass.
- Vitest + Testing Library + Playwright configured.
- `.env.example` created; `.env*` ignored except `.env.example`.
- Prototype and docs excluded from lint.

### Progress artifact (D-037)

- Local dashboard: `docs/progress/phase-1.html`.
- **Intentionally local:** no Artifact publish, no claude.ai login required. Update it after each wave.

### Next

- Wave 1: content extraction drafts (main menu, sushi menu, copy/assets, legal outline).
- Wave 2: design tokens/fonts/theme, content schemas/site/hours/allergens, i18n, layout.
- Wave 3: pages in parallel via Workflow.
- Wave 4: SEO, E2E/axe, independent reviews.
- Wave 5: integration, `pnpm verify`, preview, update artifact.

## Wave 2 – foundation – 2026-11-29

Completed tasks:
- Task 1: scaffold and quality gates.
- Task 2: Night Market tokens, self-hosted Bricolage Grotesque + Be Vietnam Pro via `next/font`, dark/light theme toggle; 8 tests total at this point.
- Task 3: Zod content schemas, site config, provisional hours, A–N / 1–13 allergen legend, Europe/Berlin open-status logic.
- Task 6: next-intl de/en/vi routing, localized pathnames, message dictionaries, Next 16 `proxy.ts` locale routing.
- Task 7: localized layout, header/footer, mobile nav, locale switcher, theme toggle, skip link.
- Task 4/5: integrated the reviewed menu drafts into `src/content/menu/main.ts` and `sushi.ts`: 49 main items/175 variant objects, 115 sushi items/131 variants, including Temaki Te1–Te6 and F5.

Verification:
- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm test` — 8 files, 23 tests pass
- `pnpm build` — pass; `/`, `/en`, `/vi` return 200 in dev
- `pnpm verify` — pass (typecheck + lint + test + build)

Workflow Wave 1:
- `phase1-wave1-content` launched; drafts produced:
  - `docs/drafts/main-menu.json` — 10 categories, 49 items, 175 variant objects (146 selectable + 29 Standard).
  - `docs/drafts/sushi-menu.json` — **11 categories, 115 items, 131 variants** after adding Temaki Te1–Te6 and F5.
  - `docs/drafts/prototype-audit.md`, `docs/drafts/legal-outline.md`.
- Critic completed; C-01..C-09 resolved/queued in `docs/drafts/wave-1-resolution.md`; drafts integrated into `src/content/menu/` with 23 tests passing.

Artifact:
- Local dashboard updated to reflect Wave 2; publish still blocked by auth (see above).

## Wave 3 – pages – completed

- Workflow `phase1-wave3-pages` completed with 5 page agents + independent reviewer.
- Tasks 8–12 done: home, menu, visit/reservation (API + Resend), about/contact, legal/allergen.
- Reviewer verdict: pass with minor issues; all W3-01..W3-07 resolved in `docs/drafts/wave-3-resolution.md`.
- `pnpm verify` passes; 18 test files / 109 tests; all public DE/EN/VI routes return 200 in dev.

## Wave 4 – SEO + E2E – completed

- Workflow `phase1-wave4-seo-e2e` produced localized metadata, canonical/hreflang, Restaurant JSON-LD, 24-URL sitemap, robots, and localized OG images.
- Independent reviewer found 6 blocking axe `label-content-name-mismatch` failures plus four follow-ups; all resolved or explicitly deferred in `docs/drafts/wave-4-resolution.md` (D-038..D-040).
- Accessibility fixes: brand link no longer overrides its visible name; allergen links put the visible code sequence first and expose the decoded legend as hidden text.
- Playwright now serves the real standalone production artifact (`node .next/standalone/server.js` with copied static assets), not `next dev`/`next start`.
- Added served-HTML SEO assertions for DE/EN/VI canonical, hreflang, JSON-LD type/url/inLanguage, and absence of fake ratings/reviews.
- `NEXT_PUBLIC_SITE_URL` is pinned to `http://localhost:3000` in CI/Playwright; the real domain is a documented deploy prerequisite (D-039).
- Cloudflare Web Analytics deferred to the Cloudflare deploy step (D-040); no analytics script ships in phase 1.

Verification:

| Command | Result |
|---|---|
| `pnpm typecheck` | Pass |
| `pnpm lint` | Pass |
| `pnpm test` | Pass — 20 files / 128 tests |
| `pnpm test:e2e` | Pass — 52 tests (24 routes, theme, mobile nav, overflow, menu, reservation, map, secret scan, 6 axe, 3 served-SEO) |

## Wave 5 – preview + QA – local portion complete

- The standalone production artifact was smoke-tested locally (`http://localhost:3000`); home and `/en/menu` returned 200 with localized metadata. The preview server is not left running.
- No deploy yet: domain, business email, legal data, exact hours, takeaway/delivery, VI review, real photos, H/I + sulfite confirmation, and Google Business Profile remain launch blockers (`docs/content-todo.md`).
- Do not push/deploy without the owner’s approval.

## Wave 5 – UI alignment with the Night Market prototype – 2026-11-29

Owner feedback: the production UI was functionally correct but felt too formal/boring and far from the approved prototype. The redesign is recorded as D-041.

Ported from `prototype/` while keeping content, routing, form/API and test contracts:

- Full-bleed hero with gradient, oversized display headline, lime accent, status badge, daily sticker, scroll hint, and meta row.
- Marquee ticker on home (the menu ticker was removed in D-044), grain overlay, reveal-on-scroll motion, animated stickers; reduced-motion fallbacks.
- Editorial type scale and eyebrow furniture; lime reserve band shared by home/menu/about/contact.
- Signature sushi cards restyled typographically (no stock photos presented as specific sushi dishes).
- Story section with floating sticker; gallery converted to a snap-scroll rail.
- Visit block with large address, full hours table and patterned map card.
- Menu: flat editorial rows with variants and allergens; the navigation was redesigned in D-044.
- Header logo mark, nav hover underline, mobile action bar, locale switcher in the mobile panel.
- Inner pages (visit/about/contact/legal) use the shared page-head treatment.

Verification:

| Command | Result |
|---|---|
| `pnpm verify` | Pass — typecheck, lint, 129/129 unit tests, standalone build |
| `pnpm test:e2e` | Pass — 54/54 (24 routes, German default, theme, mobile nav, overflow, menu, reservation, map, secret scan, signature images, 6 axe, 3 served-SEO) |
| Light-mode axe (home/menu/visit @ 1440) | 0 violations |
| Horizontal overflow @ 390 / 1440 (DE/EN/VI) | None |

German default follow-up (D-042): `/` now always serves German regardless of the browser's `Accept-Language`; EN/VI remain explicit (`/en`, `/vi`) or via the mobile/desktop language switcher. Added unit + E2E regression coverage for this.

### Signature Sushi photos (D-043)

- Four local Unsplash sushi placeholders were added to `public/images/` and credited in `docs/source/image-credits.md`.
- Every Signature card shows the localized “Symbolbild” badge; alt text starts with the localized prefix; the section has a “Symbolbilder · werden durch eigene Fotos ersetzt.” note.
- The four sushi items, names, prices, variant chips, order and menu links are unchanged; images are local, not remote runtime URLs.
- Unit test pins four images, four badges and four `Symbolbild:` alts. A new E2E test proves the images load in the production build (`naturalWidth > 0`).
- `pnpm verify` passes (129/129 unit) and `pnpm test:e2e` passes 54/54, including six axe runs and overflow checks.
- Real restaurant photos remain a launch blocker.

### Menu redesign (D-044)

- The sushi/kitchen tab switch and `MenuTabs` were removed; the menu is one continuous scroll with two uniform hero sections (Sushi, Vietnamese Kitchen).
- Heroes use the local `signature-deluxe.jpg` and `pho.jpg`, show `Symbolbild`, and share height, padding, type and count treatment: both stay 280px at 360/390px and 340px from `sm`, even when the kitchen title wraps at 360px. The chef/owner's real photos remain a launch improvement.
- The compact page head carries the new slogan “Frisch gerollt, frisch gekocht – jeden Tag.” (localized DE/EN/VI) and a text link to the allergen page; no icon-only “i”, no menu ticker.
- The sticky toolbar sits above the sushi hero. Search collapses to a magnifier; opening it shows a neutral-outline input, live count and close button; closing clears the query, restores the flat emoji chip rail and returns focus.
- Category chips are a single flat rail with emoji and no `Sushi`/`Kitchen` group labels. Search is global across both menus; empty sections hide, and one global empty state remains.
- Category anchors account for the global 90px `scroll-padding-top`: `scroll-mt-14` lands the heading 10px below the sticky toolbar instead of the previous ~98px over-offset. A new E2E test measures the heading/toolbar boxes.
- Review coverage now pins one status + one h1 + zero heroes on no match, the sushi/kitchen hero swap on “pho”, the restored 21-chip flat rail, the empty query on reopen, input-focused Escape, two visible `Symbolbild` badges, and the absence of the menu ticker.
- Verification: 129/129 unit, 56/56 E2E including the updated menu test, anchor and 360px hero checks, six axe runs and 390/1440 overflow checks.

## Launch prep – 2026-11-30

- Re-ran the complete gate on `main`: `pnpm verify` passes (129 unit tests) and `pnpm test:e2e` passes 56/56.
- Added `pnpm launch:check` (`scripts/launch-check.mjs`). It blocks the public launch when the site URL is missing/local/HTTP, Resend env is missing, legal copy still contains placeholders, or opening hours are still provisional.
- Added a manual production-oriented deploy workflow, Caddyfile, systemd unit, environment template and remote release script under `deploy/`.
- Added `docs/launch-runbook.md` covering owner inputs, DNS/Cloudflare, droplet bootstrap, GitHub secrets, first deploy, smoke checks and rollback.
- Added owner-preview CI/CD (D-046/D-047): `.github/workflows/deploy.yml` deploys on push to `main` using GitHub Secrets, installs Node 22/Caddy on the droplet, serves the preview at `http://<DEPLOY_HOST>` without auth or noindex, and uses Resend test credentials. See `docs/preview-cicd.md`.
- Current launch check: **BLOCKED (6)** — missing site URL, three Resend env values, legal placeholders and provisional hours. This is intentional; no public deploy was attempted. The preview pipeline is a separate, non-launch preview exception.

### Preview deploy fix – 2026-11-30

- First GitHub Actions preview run failed in the remote setup step: Ubuntu `adduser` rejected `3s-sushi` because `SYS_NAME_REGEX` requires a letter-first username.
- Changed the system service user/group to `sushi`; `/srv/3s-sushi`, `/etc/3s-sushi.env` and the `3s-sushi.service` unit name remain unchanged.
- Re-run the **Deploy owner preview** workflow after the fix.
- Next issue: `HOSTNAME=127.0.0.1` made Next.js standalone + next-intl redirect-loop `/` → `/`; switched to `HOSTNAME=localhost` and Caddy `[::1]:3000`. Verified app, Caddy local and public `http://167.172.221.151/` return 200.
