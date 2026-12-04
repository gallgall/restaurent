# 3S Sushi Leipzig – Phase 1

Sushi-first restaurant site for **3S Sushi**, Lützner Str. 133, 04179 Leipzig.
Phase 1 is the public introduction site: menu, visit/reservation request, story,
contact, legal/allergen pages, DE/EN/VI, dark/light theme, and SEO.

The full ordering/account/loyalty platform is a later phase (D-017).

## Stack

- Next.js 16.4.6 (App Router, Turbopack, `output: "standalone"`)
- React 19.3, TypeScript 5.9 strict, Tailwind CSS 4.3
- next-intl 4.16 with `src/proxy.ts` locale routing
- Zod content schemas; prices stored in cents
- Resend server-side Route Handler for reservation requests (no database)
- Vitest + Testing Library, Playwright + axe-core

## Local development

Requires Node 22 and pnpm 12.

```bash
pnpm install
cp .env.example .env.local   # optional for UI work
pnpm dev
```

Open <http://localhost:3000>. The unprefixed routes are German; `/en` and `/vi`
switch language.

Environment variables:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Server-only Resend key |
| `RESERVATION_TO_EMAIL` | Inbox that receives reservation requests |
| `RESERVATION_FROM_EMAIL` | Verified Resend sender |
| `NEXT_PUBLIC_SITE_URL` | Public origin baked into canonical/hreflang/JSON-LD/sitemap/OG |

Never commit `.env*.local` or real keys. With Resend unset, the reservation
endpoint returns a safe fallback and sends nothing.

## Verification

```bash
pnpm verify       # typecheck + lint + 129 unit tests + production build
pnpm test:e2e     # builds, serves the standalone artifact, runs 56 E2E/axe tests
pnpm launch:check # blocks public launch until legal data/env/domain are real
```

The Playwright server forces `RESEND_*` empty, so E2E never sends real mail.
CI runs both verification commands and uploads the Playwright report on failure.

## Production build

The build is generated in CI; the droplet only serves it (D-028).
`.github/workflows/deploy-production.yml` runs the launch gate, verifies the
site, builds with `NEXT_PUBLIC_SITE_URL=https://<domain>`, and deploys on
manual dispatch. Required GitHub variables/secrets and the full procedure are
in [`docs/production-deploy.md`](docs/production-deploy.md); the launch runbook
is [`docs/launch-runbook.md`](docs/launch-runbook.md).

```bash
export NEXT_PUBLIC_SITE_URL="https://<domain>"   # needed at build AND runtime
pnpm build
rm -rf .next/standalone/public .next/standalone/.next/static
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
node .next/standalone/server.js
```

Set the real `NEXT_PUBLIC_SITE_URL` **at build time**; it is baked into static
metadata. It must also be present in the service environment: without it the
standalone server can redirect-loop on `/`. Do not build on the 512 MB droplet.

## Content and decisions

- Source of truth for menu/allergens: `docs/source/`
- Open content items and launch blockers: `docs/content-todo.md`
- Production deploy: `docs/production-deploy.md`
- Launch runbook and owner inputs: `docs/launch-runbook.md`
- All team decisions: `docs/decisions.md`
- Design/plan: `docs/superpowers/`
- QA report: `docs/qa/phase-1-report.md`
- Local progress dashboard: `docs/progress/phase-1.html` (intentionally local)

Launch remains blocked on domain/business email, final legal data, confirmed
hours/allergens, Vietnamese review, real photos, and takeaway/delivery details.
