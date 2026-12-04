import { afterEach, describe, expect, it, vi } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import type { Locale } from "@/content/types";

import {
  absoluteUrl,
  buildPageMetadata,
  buildRobots,
  buildSitemap,
  getSiteUrl,
  localizedPath,
  opengraphImagePath,
  publicPages,
  restaurantJsonLd,
  serializeJsonLd,
} from "./seo";

const TEST_SITE = "https://example.com";
const locales: Locale[] = ["de", "en", "vi"];

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("site URL", () => {
  it("uses NEXT_PUBLIC_SITE_URL and falls back to localhost", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://3s-sushi.example/");
    expect(getSiteUrl()).toBe("https://3s-sushi.example");

    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });

  it("builds absolute URLs and normalizes slashes", () => {
    expect(absoluteUrl("/", TEST_SITE)).toBe("https://example.com/");
    expect(absoluteUrl("/en/menu", TEST_SITE)).toBe(
      "https://example.com/en/menu",
    );
    expect(absoluteUrl("/en/menu", `${TEST_SITE}/`)).toBe(
      "https://example.com/en/menu",
    );
  });
});

describe("localized paths", () => {
  it("maps every public page to its localized path", () => {
    expect(localizedPath("home", "de")).toBe("/");
    expect(localizedPath("home", "en")).toBe("/en");
    expect(localizedPath("home", "vi")).toBe("/vi");
    expect(localizedPath("menu", "de")).toBe("/speisekarte");
    expect(localizedPath("menu", "en")).toBe("/en/menu");
    expect(localizedPath("menu", "vi")).toBe("/vi/thuc-don");
    expect(localizedPath("visit", "de")).toBe("/besuch");
    expect(localizedPath("visit", "en")).toBe("/en/visit");
    expect(localizedPath("visit", "vi")).toBe("/vi/ghe-tham");
    expect(localizedPath("about", "de")).toBe("/ueber-uns");
    expect(localizedPath("about", "en")).toBe("/en/about");
    expect(localizedPath("about", "vi")).toBe("/vi/ve-chung-toi");
    expect(localizedPath("contact", "de")).toBe("/kontakt");
    expect(localizedPath("contact", "en")).toBe("/en/contact");
    expect(localizedPath("contact", "vi")).toBe("/vi/lien-he");
    expect(localizedPath("impressum", "en")).toBe("/en/impressum");
    expect(localizedPath("datenschutz", "vi")).toBe("/vi/datenschutz");
    expect(localizedPath("allergene", "de")).toBe("/allergene");
    expect(localizedPath("allergene", "en")).toBe("/en/allergene");
  });

  it("uses the localized Open Graph image route", () => {
    expect(opengraphImagePath("de")).toBe("/opengraph-image");
    expect(opengraphImagePath("en")).toBe("/en/opengraph-image");
    expect(opengraphImagePath("vi")).toBe("/vi/opengraph-image");
  });
});

describe("page metadata", () => {
  it("has a localized home title with the brand and sushi", () => {
    for (const locale of locales) {
      const metadata = buildPageMetadata("home", locale, {
        siteUrl: TEST_SITE,
      });
      expect(typeof metadata.title).toBe("string");
      const title = String(metadata.title);
      expect(title).toContain("3S Sushi Leipzig");
      expect(title.toLowerCase()).toContain("sushi");
      expect(metadata.description).toBeTruthy();
      expect(String(metadata.description)).toContain("Leipzig");
    }
  });

  it("has a canonical URL and de/en/vi hreflang alternates", () => {
    const metadata = buildPageMetadata("menu", "en", { siteUrl: TEST_SITE });

    expect(metadata.alternates?.canonical).toBe(
      "https://example.com/en/menu",
    );
    expect(metadata.alternates?.languages).toEqual({
      de: "https://example.com/speisekarte",
      en: "https://example.com/en/menu",
      vi: "https://example.com/vi/thuc-don",
    });
  });

  it("adds localized Open Graph and Twitter images for every page and locale", () => {
    for (const page of publicPages) {
      for (const locale of locales) {
        const metadata = buildPageMetadata(page, locale, {
          siteUrl: TEST_SITE,
        });
        const ogImages = metadata.openGraph?.images;
        const ogImage = Array.isArray(ogImages) ? ogImages[0] : ogImages;
        const twImages = metadata.twitter?.images;
        const twImage = Array.isArray(twImages) ? twImages[0] : twImages;

        expect(ogImage).toMatchObject({
          url: absoluteUrl(opengraphImagePath(locale), TEST_SITE),
          width: 1200,
          height: 630,
          type: "image/png",
        });
        expect(twImage).toMatchObject({
          url: absoluteUrl(opengraphImagePath(locale), TEST_SITE),
          width: 1200,
          height: 630,
        });
        expect(metadata.openGraph?.locale).toBeTruthy();
      }
    }
  });

  it("keeps legal metadata overrides while adding alternates", () => {
    const metadata = buildPageMetadata("impressum", "de", {
      siteUrl: TEST_SITE,
      title: "Impressum – 3S Sushi Leipzig",
      description: "Impressum von 3S Sushi Leipzig.",
    });

    expect(metadata.title).toBe("Impressum – 3S Sushi Leipzig");
    expect(metadata.description).toBe("Impressum von 3S Sushi Leipzig.");
    expect(metadata.alternates?.canonical).toBe(
      "https://example.com/impressum",
    );
  });
});

describe("Restaurant JSON-LD", () => {
  it("contains the restaurant identity, address, phone, hours and cuisines", () => {
    const jsonLd = restaurantJsonLd("de", TEST_SITE);

    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("Restaurant");
    expect(jsonLd.name).toContain("3S Sushi Leipzig");
    expect(jsonLd.telephone).toBe("0341 24706728");
    expect(jsonLd.priceRange).toBe("€€");
    expect(jsonLd.acceptsReservations).toBe(true);
    expect(jsonLd.servesCuisine).toEqual([
      "Sushi",
      "Japanese",
      "Vietnamese",
      "Asian",
    ]);
    expect(jsonLd.address).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Lützner Str. 133",
      postalCode: "04179",
      addressLocality: "Leipzig",
      addressCountry: "DE",
    });
    expect(jsonLd.geo).toEqual({
      "@type": "GeoCoordinates",
      latitude: 51.331022,
      longitude: 12.3177445,
    });
    expect(jsonLd.url).toBe("https://example.com/");
    expect(jsonLd.hasMenu).toBe("https://example.com/speisekarte");
    expect(jsonLd.inLanguage).toBe("de");
  });

  it("declares daily opening hours from 11:00 to 21:00", () => {
    const [hours] = restaurantJsonLd("de", TEST_SITE)
      .openingHoursSpecification;

    expect(hours.opens).toBe("11:00");
    expect(hours.closes).toBe("21:00");
    expect(hours.dayOfWeek).toEqual([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]);
  });

  it("never adds fake ratings or reviews", () => {
    const jsonLd = restaurantJsonLd("vi", TEST_SITE);

    expect(jsonLd).not.toHaveProperty("aggregateRating");
    expect(jsonLd).not.toHaveProperty("review");
    expect(JSON.stringify(jsonLd)).not.toContain("aggregateRating");
  });

  it("escapes '<' when serialized for a script tag", () => {
    const serialized = serializeJsonLd({ name: "</script><script>" });

    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c");
  });
});

describe("sitemap.xml", () => {
  it("includes every public page in de, en and vi", () => {
    const entries = buildSitemap(TEST_SITE);
    const urls = entries.map((entry) => entry.url);

    expect(entries).toHaveLength(publicPages.length * locales.length);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toEqual(
      expect.arrayContaining([
        "https://example.com/",
        "https://example.com/en",
        "https://example.com/vi",
        "https://example.com/speisekarte",
        "https://example.com/en/menu",
        "https://example.com/vi/thuc-don",
        "https://example.com/besuch",
        "https://example.com/en/visit",
        "https://example.com/vi/ghe-tham",
        "https://example.com/ueber-uns",
        "https://example.com/en/about",
        "https://example.com/vi/ve-chung-toi",
        "https://example.com/kontakt",
        "https://example.com/en/contact",
        "https://example.com/vi/lien-he",
        "https://example.com/impressum",
        "https://example.com/en/impressum",
        "https://example.com/vi/impressum",
        "https://example.com/datenschutz",
        "https://example.com/en/datenschutz",
        "https://example.com/vi/datenschutz",
        "https://example.com/allergene",
        "https://example.com/en/allergene",
        "https://example.com/vi/allergene",
      ]),
    );
  });

  it("adds hreflang alternates to every sitemap entry", () => {
    const entries = buildSitemap(TEST_SITE);

    for (const entry of entries) {
      expect(entry.alternates?.languages).toEqual({
        de: expect.stringMatching(/^https:\/\/example\.com(\/|$)/),
        en: expect.stringMatching(/^https:\/\/example\.com\/en(\/|$)/),
        vi: expect.stringMatching(/^https:\/\/example\.com\/vi(\/|$)/),
      });
    }
  });

  it("is exposed by the app sitemap route", () => {
    const entries = sitemap();

    expect(entries).toHaveLength(24);
    expect(entries.map((entry) => entry.url)).toContain(
      `${getSiteUrl()}/vi/thuc-don`,
    );
  });
});

describe("robots.txt", () => {
  it("allows crawling and points at the sitemap", () => {
    const result = buildRobots(TEST_SITE);

    expect(result.rules).toEqual([{ userAgent: "*", allow: "/" }]);
    expect(result.sitemap).toBe("https://example.com/sitemap.xml");
  });

  it("is exposed by the app robots route", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];

    expect(rules).toEqual([{ userAgent: "*", allow: "/" }]);
    expect(result.sitemap).toBe(`${getSiteUrl()}/sitemap.xml`);
  });
});
