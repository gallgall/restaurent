import AxeBuilder from "@axe-core/playwright";
import {
  expect,
  test,
  type Page,
  type TestInfo,
} from "@playwright/test";

/**
 * Phase 1 end-to-end and accessibility coverage (plan Task 14).
 *
 * The suite runs against the production standalone server started by
 * `playwright.config.ts` (built locally or by `pnpm verify` in CI). The web
 * server has `RESEND_*` forced empty so the reservation demo can never send a
 * real email from a developer workstation that happens to export credentials.
 */

const LOCALES = ["de", "en", "vi"] as const;
type Locale = (typeof LOCALES)[number];

interface RouteSpec {
  key: string;
  paths: Record<Locale, string>;
  headings: Record<Locale, string>;
}

const PUBLIC_ROUTES: RouteSpec[] = [
  {
    key: "home",
    paths: { de: "/", en: "/en", vi: "/vi" },
    headings: {
      de: "Sushi & vietnamesische Küche, mitten in Leipzig.",
      en: "Sushi & Vietnamese kitchen in the heart of Leipzig.",
      vi: "Sushi & ẩm thực Việt, ngay giữa Leipzig.",
    },
  },
  {
    key: "menu",
    paths: {
      de: "/speisekarte",
      en: "/en/menu",
      vi: "/vi/thuc-don",
    },
    headings: {
      de: "Sushi-Karte & Speisekarte",
      en: "Sushi & Food Menu",
      vi: "Thực đơn sushi & món ăn",
    },
  },
  {
    key: "visit",
    paths: { de: "/besuch", en: "/en/visit", vi: "/vi/ghe-tham" },
    headings: {
      de: "Besuch & Reservierung.",
      en: "Visit & Reservations.",
      vi: "Ghé thăm & đặt bàn.",
    },
  },
  {
    key: "about",
    paths: {
      de: "/ueber-uns",
      en: "/en/about",
      vi: "/vi/ve-chung-toi",
    },
    headings: {
      de: "Unsere Küche.",
      en: "Our kitchen.",
      vi: "Căn bếp của chúng tôi.",
    },
  },
  {
    key: "contact",
    paths: { de: "/kontakt", en: "/en/contact", vi: "/vi/lien-he" },
    headings: {
      de: "So erreichen Sie uns.",
      en: "How to reach us.",
      vi: "Cách liên hệ với chúng tôi.",
    },
  },
  {
    key: "impressum",
    paths: {
      de: "/impressum",
      en: "/en/impressum",
      vi: "/vi/impressum",
    },
    headings: {
      de: "Impressum",
      en: "Imprint",
      vi: "Impressum",
    },
  },
  {
    key: "datenschutz",
    paths: {
      de: "/datenschutz",
      en: "/en/datenschutz",
      vi: "/vi/datenschutz",
    },
    headings: {
      de: "Datenschutz",
      en: "Privacy",
      vi: "Datenschutz",
    },
  },
  {
    key: "allergene",
    paths: {
      de: "/allergene",
      en: "/en/allergene",
      vi: "/vi/allergene",
    },
    headings: {
      de: "Allergene & Zusatzstoffe",
      en: "Allergens & additives",
      vi: "Allergen & phụ gia",
    },
  },
];

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

/** YYYY-MM-DD for the Europe/Berlin wall clock, offset by whole days. */
function berlinDateKey(offsetDays: number): string {
  const instant = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1_000);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(instant);
  const lookup = Object.fromEntries(
    parts.map((part) => [part.type, part.value]),
  );
  return `${lookup.year}-${lookup.month}-${lookup.day}`;
}

let ipCounter = 0;

/**
 * The reservation route rate-limits 5 requests per 10 minutes per client.
 * Parallel tests share one dev-server process, so each request gets its own
 * `cf-connecting-ip` value to stay inside separate buckets.
 */
function uniqueClientIp(testInfo: TestInfo): string {
  ipCounter += 1;
  return `10.${(testInfo.workerIndex % 250) + 1}.${(ipCounter % 250) + 1}.${
    (Date.now() % 200) + 1
  }`;
}

interface ReservationFormOptions {
  date: string;
  time: string;
  partySize?: number;
  privacy?: boolean;
}

async function fillReservationForm(
  page: Page,
  { date, time, partySize = 2, privacy = true }: ReservationFormOptions,
) {
  await page.locator("#reservation-name").fill("3S E2E Test");
  await page.locator("#reservation-phone").fill("0341 123456");
  await page.locator("#reservation-date").fill(date);
  await page.locator("#reservation-time").selectOption(time);
  await page.locator("#reservation-party").selectOption(String(partySize));
  if (privacy) {
    await page.locator("#reservation-privacy").check();
  }
}

/**
 * Adds an option the UI does not offer and fires React's change handler. Used
 * to exercise the validation branches for values a normal visitor can only
 * reach through tampering (party > 12, closed-hour time).
 */
async function injectSelectValue(
  page: Page,
  selector: string,
  value: string,
) {
  await page.locator(selector).evaluate((element, injectedValue) => {
    const select = element as HTMLSelectElement;
    const option = document.createElement("option");
    option.value = injectedValue;
    option.textContent = injectedValue;
    select.append(option);
    select.value = injectedValue;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }, value);
}

function trackReservationRequests(page: Page) {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (
      request.method() === "POST" &&
      request.url().includes("/api/reservation")
    ) {
      requests.push(request.url());
    }
  });
  return {
    get count() {
      return requests.length;
    },
  };
}

async function expectNoOverflow(page: Page, label: string) {
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  const message = `${label}: document scrollWidth ${metrics.document}px / body ${metrics.body}px vs viewport ${metrics.viewport}px`;
  expect(metrics.document, message).toBeLessThanOrEqual(metrics.viewport + 1);
  expect(metrics.body, message).toBeLessThanOrEqual(metrics.viewport + 1);
}

// ---------------------------------------------------------------------------
// 1. Public routes and localized headings (DE / EN / VI)
// ---------------------------------------------------------------------------

for (const locale of LOCALES) {
  test.describe(`public routes – ${locale}`, () => {
    for (const route of PUBLIC_ROUTES) {
      test(`${route.key} returns 200 with a localized heading`, async ({
        page,
      }) => {
        const response = await page.goto(route.paths[locale]);

        expect(response?.status(), route.paths[locale]).toBe(200);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("h1")).toHaveText(route.headings[locale]);
      });
    }
  });
}

// ---------------------------------------------------------------------------
// German default: no browser-language redirect at /
// ---------------------------------------------------------------------------

test.describe("German is always the unprefixed default", () => {
  test.use({ locale: "en-US" });

  test("keeps / in German for an English browser", async ({ page }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe("/");
    await expect(page.locator("h1")).toHaveText(
      "Sushi & vietnamesische Küche, mitten in Leipzig.",
    );
  });
});

// ---------------------------------------------------------------------------
// Signature photos: local assets load and stay labelled as placeholders
// ---------------------------------------------------------------------------

test("signature sushi photos load and are labelled Symbolbild", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator('section[aria-labelledby="signature-title"]');
  await section.scrollIntoViewIfNeeded();

  const images = section.locator("img");
  await expect(images).toHaveCount(4);

  await expect
    .poll(async () => {
      const widths = await images.evaluateAll((nodes) =>
        nodes.map((node) => (node as HTMLImageElement).naturalWidth),
      );
      return widths.filter((width) => width > 0).length;
    })
    .toBe(4);

  await expect(section.getByText("Symbolbild", { exact: true })).toHaveCount(4);
});

// ---------------------------------------------------------------------------
// 2. Served SEO output: canonical, hreflang, Restaurant JSON-LD
// ---------------------------------------------------------------------------

for (const locale of LOCALES) {
  test(`served SEO output is correct – ${locale}`, async ({ page }) => {
    const path = locale === "de" ? "/" : `/${locale}`;
    // Next normalizes the root canonical to the bare origin (no trailing
    // slash), so mirror that normalization in the expectation.
    const seoUrl = (value: string) =>
      new URL(value, "http://localhost:3000").toString().replace(/\/$/, "");
    const canonical = seoUrl(path);
    // JSON-LD uses the raw absolute home URL, which keeps the root slash.
    const jsonLdUrl = new URL(path, "http://localhost:3000").toString();

    await page.goto(path);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      canonical,
    );

    const alternates = page.locator('link[rel="alternate"][hreflang]');
    await expect(alternates).toHaveCount(3);
    for (const alternateLocale of LOCALES) {
      const alternatePath =
        alternateLocale === "de" ? "/" : `/${alternateLocale}`;
      await expect(
        page.locator(`link[hreflang="${alternateLocale}"]`),
      ).toHaveAttribute("href", seoUrl(alternatePath));
    }

    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const data = JSON.parse(jsonLd ?? "{}") as Record<string, unknown>;

    expect(data["@type"]).toBe("Restaurant");
    expect(data.url).toBe(jsonLdUrl);
    expect(data.inLanguage).toBe(locale);
    expect(data).not.toHaveProperty("aggregateRating");
    expect(data).not.toHaveProperty("review");
  });
}

// ---------------------------------------------------------------------------
// 3. Theme, mobile navigation, horizontal overflow
// ---------------------------------------------------------------------------

test("theme toggle switches dark/light and persists across reloads", async ({
  page,
}) => {
  await page.goto("/");

  const html = page.locator("html");
  const toggle = page.locator("button.theme-toggle");

  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem("vf-theme")))
    .toBe("light");

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem("vf-theme")))
    .toBe("dark");

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

test("header tabs open the next page at the top", async ({ page }) => {
  // Regression: with a global `scroll-behavior: smooth`, Next.js 16 no longer
  // overrides it during client-side transitions unless `<html>` carries
  // `data-scroll-behavior="smooth"`. Without the attribute the page settled
  // part-way down on every tab switch (e.g. 231px on /ueber-uns).
  for (const path of ["/ueber-uns", "/speisekarte", "/besuch", "/kontakt"]) {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator(`header nav a[href="${path}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));

    // The buggy scroll runs as a smooth animation, so read the settled
    // position rather than the pre-animation 0.
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test.describe("mobile navigation at 390px", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens and closes", async ({ page }) => {
    await page.goto("/");

    // The trigger's accessible name flips between open/close, so identify it
    // by its stable aria-controls relationship instead.
    const trigger = page.locator('button[aria-controls="mobile-nav"]');
    await expect(trigger).toHaveAttribute("aria-label", "Menü öffnen");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-label", "Menü schließen");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const panel = page.locator("#mobile-nav");
    await expect(panel).toBeVisible();
    await expect(
      panel.getByRole("link", { name: "Speisekarte" }),
    ).toBeVisible();

    await panel.getByRole("button", { name: "Menü schließen" }).click();
    await expect(page.locator("#mobile-nav")).toHaveCount(0);
    await expect(trigger).toHaveAttribute("aria-label", "Menü öffnen");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});

for (const width of [390, 1440] as const) {
  for (const locale of LOCALES) {
    test(`no horizontal overflow at ${width}px – ${locale}`, async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await page.setViewportSize({
        width,
        height: width === 390 ? 844 : 900,
      });

      for (const route of PUBLIC_ROUTES) {
        const label = `${locale} ${route.paths[locale]} @ ${width}px`;
        // First visits compile routes in dev and can trigger an HMR reload that
        // destroys the execution context mid-measurement; retry the check.
        await expect(async () => {
          await page.goto(route.paths[locale]);
          await expectNoOverflow(page, label);
        }).toPass({ timeout: 15_000 });
      }
    });
  }
}

// ---------------------------------------------------------------------------
// 3. Menu: two sections, uniform heroes, global search, variants, allergens
// ---------------------------------------------------------------------------

test("menu shows both sections, uniform heroes, and searches globally", async ({
  page,
}) => {
  await page.goto("/speisekarte");

  await expect(page.getByRole("tab")).toHaveCount(0);
  await expect(page.locator(".ticker")).toHaveCount(0);
  await expect(
    page.getByText("Frisch gerollt, frisch gekocht – jeden Tag."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Allergene & Zusatzstoffe", exact: true }),
  ).toBeVisible();

  await expect(page.locator("#cat-sushi-menus-title")).toHaveText(
    "Sushi Menüs",
  );
  await expect(page.locator("#cat-vorspeisen-title")).toHaveText("Vorspeisen");
  await expect(page.locator("#cat-maki-title")).toBeVisible();
  await expect(page.locator("#cat-gebratener-reis-title")).toBeVisible();

  const heroes = page.locator('img[alt^="Symbolbild"]');
  await expect(heroes).toHaveCount(2);
  const badges = page.getByText("Symbolbild", { exact: true });
  await expect(badges).toHaveCount(2);
  for (let index = 0; index < 2; index += 1) {
    await heroes.nth(index).scrollIntoViewIfNeeded();
    await expect
      .poll(async () =>
        heroes
          .nth(index)
          .evaluate((image) => (image as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    await expect(badges.nth(index)).toBeVisible();
  }

  await page.getByRole("button", { name: "Gericht suchen" }).click();
  await page.locator("#menu-search").fill("pho");

  await expect(page.locator("p[aria-live='polite']")).toHaveText("3 Gerichte");
  await expect(page.locator("#menu-item-77-name")).toHaveText("Phở");
  await expect(page.locator("#menu-item-79-name")).toHaveText("Pho Tron");
  await expect(page.locator("#menu-item-83-name")).toHaveText("Pho Xao");
  await expect(page.locator("#cat-maki-title")).toHaveCount(0);
  await expect(page.locator("#menu-sushi-title")).toHaveCount(0);
  await expect(page.locator("#menu-kitchen-title")).toBeVisible();
  await expect(page.locator("#cat-nudelsuppen-title")).toHaveText(
    "Nudelsuppen",
  );
  await expect(page.locator("#menu-item-3-name")).toHaveCount(0);

  await page.getByRole("button", { name: "Suche schließen" }).click();
  await expect(page.locator("#menu-search")).toHaveCount(0);
  await expect(page.locator("#cat-maki-title")).toBeVisible();

  await page.getByRole("button", { name: "Gericht suchen" }).click();
  await page.locator("#menu-search").fill("zzzz");
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("#menu-sushi-title")).toHaveCount(0);
  await expect(page.locator("#menu-kitchen-title")).toHaveCount(0);

  await page.getByRole("button", { name: "Suche schließen" }).click();
  await expect(page.locator("#cat-maki-title")).toBeVisible();
});

test("menu category anchors land below the sticky toolbar", async ({
  page,
}) => {
  await page.goto("/speisekarte");
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
  });

  await page.getByRole("link", { name: "Maki", exact: true }).click();
  await page.waitForTimeout(100);

  const toolbarBox = await page.locator("#menu-toolbar").boundingBox();
  const headingBox = await page.locator("#cat-maki-title").boundingBox();

  expect(toolbarBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  const toolbarBottom = toolbarBox!.y + toolbarBox!.height;

  expect(headingBox!.y).toBeGreaterThanOrEqual(toolbarBottom - 2);
  expect(headingBox!.y).toBeLessThanOrEqual(toolbarBottom + 40);
});

test("menu heroes stay equal height at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/speisekarte");

  const heights = await Promise.all([
    page
      .locator('section[aria-labelledby="menu-sushi-title"]')
      .evaluate((element) => Math.round(element.getBoundingClientRect().height)),
    page
      .locator('section[aria-labelledby="menu-kitchen-title"]')
      .evaluate((element) => Math.round(element.getBoundingClientRect().height)),
  ]);

  expect(Math.abs(heights[0] - heights[1])).toBeLessThanOrEqual(1);
});

test("Pa5/Pa7 are 6,50 € and Special Rolls switch between 4/8 pieces", async ({
  page,
}) => {
  await page.goto("/speisekarte");

  const price = (id: string) =>
    page.locator(
      `article[aria-labelledby="menu-item-${id}-name"] p.text-accent`,
    );

  await expect(price("Pa5")).toHaveText(/6,50\s*€/);
  await expect(price("Pa7")).toHaveText(/6,50\s*€/);
  await expect(page.locator("#variant-Pa5")).toHaveCount(0);
  await expect(page.locator("#variant-Pa7")).toHaveCount(0);

  const sp1 = page.locator('article[aria-labelledby="menu-item-Sp1-name"]');
  await expect(sp1.locator("p.text-accent")).toHaveText(/6,50\s*€/);
  await expect(
    page.locator("#variant-Sp1 option[value='4pcs']"),
  ).toContainText("4 Stk.");
  await expect(
    page.locator("#variant-Sp1 option[value='8pcs']"),
  ).toContainText("8 Stk.");

  await page.locator("#variant-Sp1").selectOption("8pcs");
  await expect(sp1.locator("p.text-accent")).toHaveText(/7,50\s*€/);

  await page.locator("#variant-Sp1").selectOption("4pcs");
  await expect(sp1.locator("p.text-accent")).toHaveText(/6,50\s*€/);
});

test("allergen fallback for item 6 and selected-variant allergens for item 3", async ({
  page,
}) => {
  await page.goto("/speisekarte");

  const item6 = page.locator('article[aria-labelledby="menu-item-6-name"]');
  await expect(item6).toContainText("Allergene auf Anfrage");
  await expect(item6.locator("abbr")).toHaveCount(0);

  const item3 = page.locator('article[aria-labelledby="menu-item-3-name"]');
  await expect(item3).not.toContainText("Allergene auf Anfrage");
  await expect(item3.locator("abbr")).toHaveText(["E", "F"]);

  await page.locator("#variant-3").selectOption("B");
  await expect(item3.locator("abbr")).toHaveText(["E"]);
});

// ---------------------------------------------------------------------------
// 4. Reservation validation, safe fallback, and secret hygiene
// ---------------------------------------------------------------------------

test("rejects a past reservation date without calling the API", async ({
  page,
}, testInfo) => {
  await page.setExtraHTTPHeaders({
    "cf-connecting-ip": uniqueClientIp(testInfo),
  });
  await page.goto("/besuch#reservieren");

  const api = trackReservationRequests(page);
  await fillReservationForm(page, {
    date: berlinDateKey(-1),
    time: "12:00",
  });
  await page.getByRole("button", { name: "Anfrage senden" }).click();

  await expect(page.locator("#reservation-date-error")).toHaveText(
    "Das Datum liegt in der Vergangenheit.",
  );
  await expect(page.locator("#reservation-date")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  expect(api.count).toBe(0);
});

test("rejects a reservation below 11:00 in the UI", async ({ page }, testInfo) => {
  await page.setExtraHTTPHeaders({
    "cf-connecting-ip": uniqueClientIp(testInfo),
  });
  await page.goto("/besuch#reservieren");

  const api = trackReservationRequests(page);
  await fillReservationForm(page, {
    date: berlinDateKey(1),
    time: "12:00",
  });
  await injectSelectValue(page, "#reservation-time", "10:00");
  await page.getByRole("button", { name: "Anfrage senden" }).click();

  await expect(page.locator("#reservation-time-error")).toHaveText(
    "Wir sind täglich von 11:00 bis 21:00 Uhr geöffnet.",
  );
  expect(api.count).toBe(0);
});

test("rejects a party larger than 12 in the UI", async ({ page }, testInfo) => {
  await page.setExtraHTTPHeaders({
    "cf-connecting-ip": uniqueClientIp(testInfo),
  });
  await page.goto("/besuch#reservieren");

  const api = trackReservationRequests(page);
  await fillReservationForm(page, {
    date: berlinDateKey(1),
    time: "12:00",
  });
  await injectSelectValue(page, "#reservation-party", "13");
  await page.getByRole("button", { name: "Anfrage senden" }).click();

  await expect(page.locator("#reservation-party-error")).toHaveText(
    "Bitte wählen Sie 1 bis 12 Personen. Für größere Gruppen rufen Sie uns bitte an.",
  );
  expect(api.count).toBe(0);
});

test("rejects a reservation without privacy consent", async ({
  page,
}, testInfo) => {
  await page.setExtraHTTPHeaders({
    "cf-connecting-ip": uniqueClientIp(testInfo),
  });
  await page.goto("/besuch#reservieren");

  const api = trackReservationRequests(page);
  await fillReservationForm(page, {
    date: berlinDateKey(1),
    time: "12:00",
    privacy: false,
  });
  await page.getByRole("button", { name: "Anfrage senden" }).click();

  await expect(page.locator("#reservation-privacy-error")).toHaveText(
    "Bitte stimmen Sie der Datenschutzerklärung zu.",
  );
  await expect(page.locator("#reservation-privacy")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  expect(api.count).toBe(0);
});

test("reservation API independently rejects invalid payloads", async ({
  request,
}, testInfo) => {
  const base = {
    name: "3S E2E API Test",
    phone: "0341 123456",
    email: "",
    date: berlinDateKey(1),
    time: "12:00",
    partySize: 2,
    notes: "",
    privacy: true,
    website: "",
    renderedAt: Date.now() - 5_000,
  };

  const cases = [
    { name: "past date", body: { ...base, date: berlinDateKey(-1) } },
    { name: "outside opening hours", body: { ...base, time: "23:00" } },
    { name: "party larger than 12", body: { ...base, partySize: 13 } },
    { name: "privacy unchecked", body: { ...base, privacy: false } },
  ];

  for (const invalidCase of cases) {
    await test.step(invalidCase.name, async () => {
      const response = await request.post("/api/reservation", {
        headers: { "cf-connecting-ip": uniqueClientIp(testInfo) },
        data: invalidCase.body,
      });

      expect(response.status(), invalidCase.name).toBe(400);
      expect(await response.json()).toEqual({
        ok: false,
        error: "invalid",
      });
    });
  }
});

test("valid reservation demo shows the safe fallback without sending mail", async ({
  page,
}, testInfo) => {
  await page.setExtraHTTPHeaders({
    "cf-connecting-ip": uniqueClientIp(testInfo),
  });

  const apiResponses: Array<{ status: number; body: unknown }> = [];
  page.on("response", async (response) => {
    if (
      response.request().method() === "POST" &&
      response.url().includes("/api/reservation")
    ) {
      apiResponses.push({
        status: response.status(),
        body: await response.json().catch(() => null),
      });
    }
  });

  await page.goto("/besuch#reservieren");
  await fillReservationForm(page, {
    date: berlinDateKey(1),
    time: "12:00",
    partySize: 4,
  });

  // The route rejects submissions younger than 2 s as bot traffic.
  await page.waitForTimeout(2_300);
  await page.getByRole("button", { name: "Anfrage senden" }).click();

  const fallback = page
    .getByRole("alert")
    .filter({ hasText: "Die Anfrage konnte nicht gesendet werden." });
  await expect(fallback).toBeVisible();
  await expect(fallback).toContainText(
    "Die Anfrage konnte nicht gesendet werden.",
  );
  await expect(fallback).toContainText("0341 24706728");

  await expect
    .poll(() => apiResponses[0]?.status, { timeout: 10_000 })
    .toBe(503);
  expect(apiResponses[0]?.body).toEqual({
    ok: false,
    error: "unavailable",
  });
});

test("reservation API key is not exposed in page source or client scripts", async ({
  page,
  request,
}) => {
  await page.goto("/besuch");

  const html = await page.content();
  expect(html).not.toContain("RESEND_API_KEY");
  expect(html).not.toMatch(/\bre_[A-Za-z0-9]{16,}/);

  const scriptUrls = await page
    .locator("script[src]")
    .evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLScriptElement).src),
    );

  for (const url of scriptUrls) {
    const response = await request.get(url);
    if (!response.ok()) continue;
    const source = await response.text();
    expect(source, url).not.toContain("RESEND_API_KEY");
    expect(source, url).not.toMatch(/\bre_[A-Za-z0-9]{16,}/);
  }
});

// ---------------------------------------------------------------------------
// 5. Map click-to-load
// ---------------------------------------------------------------------------

test("map iframe is absent until Karte laden is clicked", async ({ page }) => {
  await page.goto("/besuch");

  await expect(page.locator("iframe")).toHaveCount(0);

  await page.getByRole("button", { name: "Karte laden" }).click();

  const iframe = page.locator('iframe[title*="OpenStreetMap"]');
  await expect(iframe).toBeVisible();
  await expect(iframe).toHaveAttribute(
    "src",
    /openstreetmap\.org\/export\/embed\.html/,
  );
});

// ---------------------------------------------------------------------------
// 6. Axe: WCAG 2.1 A/AA on home, menu, and visit at 390px and 1440px
// ---------------------------------------------------------------------------

const AXE_PAGES = [
  { key: "home", path: "/" },
  { key: "menu", path: "/speisekarte" },
  { key: "visit", path: "/besuch" },
] as const;

for (const width of [390, 1440] as const) {
  for (const axePage of AXE_PAGES) {
    test(`axe WCAG 2.1 A/AA – ${axePage.key} @ ${width}px`, async ({
      page,
    }, testInfo) => {
      await page.setViewportSize({
        width,
        height: width === 390 ? 844 : 900,
      });
      await page.goto(axePage.path);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const violations = results.violations;
      await testInfo.attach(`axe-${axePage.key}-${width}`, {
        body: JSON.stringify(violations, null, 2),
        contentType: "application/json",
      });

      const summary = violations
        .map((violation) => {
          const nodes = violation.nodes
            .slice(0, 5)
            .map(
              (node) =>
                `  target: ${node.target.join(" ")}\n  html: ${node.html.slice(0, 240)}`,
            )
            .join("\n");
          return `${violation.id} [${violation.impact ?? "unknown"}] ${violation.help} — ${violation.nodes.length} node(s)\n${nodes}`;
        })
        .join("\n");

      expect(
        summary,
        `axe violations on ${axePage.path} @ ${width}px:\n${summary}`,
      ).toBe("");
    });
  }
}
