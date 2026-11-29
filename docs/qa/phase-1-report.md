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

Verification:
- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm test` — 6 files, 17 tests pass
- `pnpm build` — pass; `/`, `/en`, `/vi` return 200 in dev
- `pnpm verify` — not rerun after Wave 2 yet; build/test individually pass

Workflow Wave 1:
- `phase1-wave1-content` launched; drafts produced:
  - `docs/drafts/main-menu.json` — 10 categories, 49 items, 175 variants (needs critic/QA; prototype said 146).
  - `docs/drafts/sushi-menu.json` — 10 categories, 109 items, 125 variants.
  - `docs/drafts/prototype-audit.md`, `docs/drafts/legal-outline.md`.
- Critic pending; do not integrate drafts until its report is reviewed.

Artifact:
- Local dashboard updated to reflect Wave 2; publish still blocked by auth (see above).
