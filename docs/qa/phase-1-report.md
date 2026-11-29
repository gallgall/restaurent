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

### Progress artifact

- Local dashboard: `docs/progress/phase-1.html`.
- **Publish blocked:** the Artifact tool requires a claude.ai login, but this session uses `ANTHROPIC_AUTH_TOKEN`, which takes precedence. Required: unset `ANTHROPIC_AUTH_TOKEN`, run `/login`, select “Claude account with subscription”, then publish again. Do not retry until that is done.
- Local file can be opened directly in a browser in the meantime.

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

## Wave 4 – SEO + E2E – in progress

- Workflow `phase1-wave4-seo-e2e` launched with parallel SEO and Playwright/axe agents plus a reviewer.
