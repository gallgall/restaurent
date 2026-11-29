import { defineConfig, devices } from "@playwright/test";

// `output: "standalone"` ships a minimal server that does not copy static
// assets by itself. Copy them into the standalone tree as the Next.js docs
// prescribe, then serve exactly the artifact that goes to the droplet.
const serveStandalone = [
  "rm -rf .next/standalone/public .next/standalone/.next/static",
  "cp -r public .next/standalone/",
  "cp -r .next/static .next/standalone/.next/",
  "node .next/standalone/server.js",
].join(" && ");

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  // One worker: the suite exercises the reservation rate limiter and shared
  // server state, so serial execution keeps runs deterministic. The whole
  // suite still finishes in under a minute against the production server.
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    // `localhost` (not 127.0.0.1): next-intl's locale detection and the
    // absolute metadata URL fallback both assume this origin.
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    // The site treats the unprefixed routes as the German default. Simulate a
    // German visitor so next-intl's Accept-Language detection does not rewrite
    // `/speisekarte` to `/en/menu`; EN/VI are exercised via explicit prefixes.
    locale: "de-DE",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    // CI runs `pnpm verify` first, so the production build already exists.
    // Locally, build first so the suite always tests the production artifact.
    command: process.env.CI
      ? serveStandalone
      : `pnpm build && ${serveStandalone}`,
    url: "http://localhost:3000",
    // Always start a fresh server: reusing a developer's running server would
    // bypass the empty RESEND_* environment and could send real mail from the
    // reservation test.
    reuseExistingServer: false,
    timeout: 180_000,
    // Force the reservation email integration off so E2E never sends real
    // mail, even on a workstation with production credentials exported. Pin
    // the public URL so canonical/hreflang output is deterministic in tests.
    env: {
      RESEND_API_KEY: "",
      RESERVATION_TO_EMAIL: "",
      RESERVATION_FROM_EMAIL: "",
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
    },
  },
});
