# Wave 4 resolution

All reviewer issues in `docs/drafts/wave-4-review.md` are resolved or explicitly deferred to launch.

- **W4-01 (blocking):** Fixed both shared components.
  - `src/components/layout/SiteHeader.tsx`: removed the hardcoded German `aria-label` from the brand link. Its accessible name is now the visible “3S Sushi / Leipzig · Neulindenau” text in every locale.
  - `src/components/menu/AllergenCodes.tsx`: removed the expanded `aria-label`. The link now exposes the visible code sequence first (via the `abbr` badges) followed by a visually hidden decoded legend, so the accessible name contains the visible label and still announces every code’s meaning. Menu tests updated to match the served accessible names.
- **W4-02:** `playwright.config.ts` now builds and serves the real `output: "standalone"` artifact (`node .next/standalone/server.js` with `public`/`.next/static` copied per the Next.js self-hosting docs). CI reuses the build produced by `pnpm verify`; local runs build first. The stale `next dev` worker rationale was removed.
- **W4-03:** `NEXT_PUBLIC_SITE_URL` is pinned to `http://localhost:3000` for CI and Playwright builds so SEO output is deterministic. Setting the real domain in the deploy build is tracked as a launch prerequisite in `docs/content-todo.md` and recorded in D-039.
- **W4-04:** Cloudflare Web Analytics is deferred to the Cloudflare/DigitalOcean setup (D-040). It is cookieless and can be injected by Cloudflare’s proxy without adding a package or runtime Google service; the Datenschutz page must name it at launch.
- **W4-05:** Added three E2E assertions (DE/EN/VI home) for the served canonical, all three hreflang alternates, Restaurant JSON-LD `@type`/`url`/`inLanguage`, and absence of `aggregateRating`/`review`.

**Verification (production standalone server):**

- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm test` — 20 files / 128 tests pass
- `pnpm test:e2e` — 52 tests pass, including 6 axe runs and 3 served-SEO checks
- Manual build served through `node .next/standalone/server.js`; no `next start` standalone warning remains.
