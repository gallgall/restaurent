import type { Metadata, MetadataRoute } from "next";

import { openingHours } from "@/content/hours";
import { siteConfig } from "@/content/site";
import type { Locale, Weekday } from "@/content/types";
import { weekdays } from "@/content/types";
import { routing } from "@/i18n/routing";

export const SITE_NAME = "3S Sushi Leipzig";
export const DEFAULT_SITE_URL = "http://localhost:3000";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export const publicPages = [
  "home",
  "menu",
  "visit",
  "about",
  "contact",
  "impressum",
  "datenschutz",
  "allergene",
] as const;

export type PublicPage = (typeof publicPages)[number];

const pageHrefs = {
  home: "/",
  menu: "/speisekarte",
  visit: "/besuch",
  about: "/ueber-uns",
  contact: "/kontakt",
  impressum: "/impressum",
  datenschutz: "/datenschutz",
  allergene: "/allergene",
} as const satisfies Record<PublicPage, keyof typeof routing.pathnames>;

export interface PageMetadataCopy {
  title: string;
  description: string;
}

export const pageMetadataCopy: Record<
  PublicPage,
  Record<Locale, PageMetadataCopy>
> = {
  home: {
    de: {
      title: "3S Sushi Leipzig – Sushi & vietnamesische Küche in Neulindenau",
      description:
        "Frisches Sushi, Maki und vietnamesische Klassiker bei 3S Sushi in der Lützner Str. 133, Leipzig-Neulindenau. Täglich 11–21 Uhr.",
    },
    en: {
      title: "3S Sushi Leipzig – Sushi & Vietnamese cuisine in Neulindenau",
      description:
        "Fresh sushi, maki and Vietnamese classics at 3S Sushi, Lützner Str. 133 in Leipzig-Neulindenau. Open daily 11–21.",
    },
    vi: {
      title: "3S Sushi Leipzig – Sushi & ẩm thực Việt tại Neulindenau",
      description:
        "Sushi, maki tươi và món Việt tại 3S Sushi, Lützner Str. 133, Leipzig-Neulindenau. Mở hằng ngày 11–21.",
    },
  },
  menu: {
    de: {
      title: "Sushi-Karte & Speisekarte – 3S Sushi Leipzig",
      description:
        "Die Sushi-Karte und vietnamesische Speisekarte von 3S Sushi Leipzig: Maki, Nigiri, Special Rolls, Klassiker und Allergen-Angaben.",
    },
    en: {
      title: "Sushi & Food Menu – 3S Sushi Leipzig",
      description:
        "The sushi and Vietnamese menu at 3S Sushi Leipzig: maki, nigiri, special rolls, Vietnamese classics and allergen notes.",
    },
    vi: {
      title: "Thực đơn sushi & món ăn – 3S Sushi Leipzig",
      description:
        "Thực đơn sushi và món Việt tại 3S Sushi Leipzig: maki, nigiri, special rolls, món Việt và thông tin allergen.",
    },
  },
  visit: {
    de: {
      title: "Besuch & Reservierung – 3S Sushi Leipzig",
      description:
        "Besuch & Reservierung bei 3S Sushi Leipzig: Lützner Str. 133, 04179 Leipzig-Neulindenau, täglich 11–21 Uhr. Tisch telefonisch reservieren.",
    },
    en: {
      title: "Visit & Reservations – 3S Sushi Leipzig",
      description:
        "Visit and reserve at 3S Sushi Leipzig: Lützner Str. 133, 04179 Leipzig-Neulindenau, daily 11–21. Reserve by phone.",
    },
    vi: {
      title: "Ghé thăm & đặt bàn – 3S Sushi Leipzig",
      description:
        "Ghé thăm và đặt bàn tại 3S Sushi Leipzig: Lützner Str. 133, 04179 Leipzig-Neulindenau, hằng ngày 11–21. Đặt bàn qua điện thoại.",
    },
  },
  about: {
    de: {
      title: "Über uns – 3S Sushi Leipzig",
      description:
        "3S Sushi Leipzig verbindet frische Sushi-Küche mit vietnamesischen Klassikern in Leipzig-Neulindenau – täglich 11–21 Uhr.",
    },
    en: {
      title: "About us – 3S Sushi Leipzig",
      description:
        "3S Sushi Leipzig combines fresh sushi with Vietnamese classics in Leipzig-Neulindenau – open daily 11–21.",
    },
    vi: {
      title: "Về chúng tôi – 3S Sushi Leipzig",
      description:
        "3S Sushi Leipzig kết hợp sushi tươi với món Việt tại Leipzig-Neulindenau – mở hằng ngày 11–21.",
    },
  },
  contact: {
    de: {
      title: "Kontakt – 3S Sushi Leipzig",
      description:
        "Kontakt zu 3S Sushi Leipzig: Lützner Str. 133, 04179 Leipzig. Telefon 0341 24706728 oder 0341 24841334.",
    },
    en: {
      title: "Contact – 3S Sushi Leipzig",
      description:
        "Contact 3S Sushi Leipzig: Lützner Str. 133, 04179 Leipzig, Germany. Phone 0341 24706728 or 0341 24841334.",
    },
    vi: {
      title: "Liên hệ – 3S Sushi Leipzig",
      description:
        "Liên hệ 3S Sushi Leipzig: Lützner Str. 133, 04179 Leipzig, Đức. Điện thoại 0341 24706728 hoặc 0341 24841334.",
    },
  },
  impressum: {
    de: {
      title: "Impressum – 3S Sushi Leipzig",
      description:
        "Impressum von 3S Sushi Leipzig – Anbieterangaben nach § 5 DDG, vor dem Launch zu vervollständigen.",
    },
    en: {
      title: "Legal notice – 3S Sushi Leipzig",
      description:
        "Legal notice for 3S Sushi Leipzig – provider information under § 5 DDG, to be completed before launch.",
    },
    vi: {
      title: "Thông tin pháp lý – 3S Sushi Leipzig",
      description:
        "Thông tin pháp lý của 3S Sushi Leipzig – thông tin nhà cung cấp theo § 5 DDG, cần hoàn thiện trước khi ra mắt.",
    },
  },
  datenschutz: {
    de: {
      title: "Datenschutz – 3S Sushi Leipzig",
      description:
        "Datenschutzerklärung von 3S Sushi Leipzig – Informationen nach Art. 13 DSGVO, vor dem Launch zu vervollständigen.",
    },
    en: {
      title: "Privacy – 3S Sushi Leipzig",
      description:
        "Privacy notice for 3S Sushi Leipzig – information under Art. 13 GDPR, to be completed before launch.",
    },
    vi: {
      title: "Quyền riêng tư – 3S Sushi Leipzig",
      description:
        "Chính sách dữ liệu của 3S Sushi Leipzig – thông tin theo Art. 13 DSGVO, cần hoàn thiện trước khi ra mắt.",
    },
  },
  allergene: {
    de: {
      title: "Allergene & Zusatzstoffe – 3S Sushi Leipzig",
      description:
        "Allergen- und Zusatzstoff-Legende von 3S Sushi Leipzig: 14 Allergene A–N, Zusatzstoffe 1–13, Hinweise zu H/I und Sulfiten.",
    },
    en: {
      title: "Allergens & additives – 3S Sushi Leipzig",
      description:
        "Allergen and additive legend for 3S Sushi Leipzig: 14 allergens A–N, additives 1–13, notes on H/I and sulphites.",
    },
    vi: {
      title: "Allergen & phụ gia – 3S Sushi Leipzig",
      description:
        "Bảng chú thích allergen và phụ gia của 3S Sushi Leipzig: 14 allergen A–N, phụ gia 1–13, lưu ý về H/I và sulfite.",
    },
  },
};

export interface OgImageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const ogImageCopy: Record<Locale, OgImageCopy> = {
  de: {
    eyebrow: "Sushi · Vietnamesisch · Leipzig",
    title: "Sushi & vietnamesische Küche",
    subtitle: "Frisch gerollt in Leipzig-Neulindenau",
  },
  en: {
    eyebrow: "Sushi · Vietnamese · Leipzig",
    title: "Sushi & Vietnamese cuisine",
    subtitle: "Freshly rolled in Leipzig-Neulindenau",
  },
  vi: {
    eyebrow: "Sushi · Việt · Leipzig",
    title: "Sushi & ẩm thực Việt",
    subtitle: "Cuộn tươi tại Leipzig-Neulindenau",
  },
};

const OG_LOCALES: Record<Locale, string> = {
  de: "de_DE",
  en: "en_US",
  vi: "vi_VN",
};

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (configured || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

export function resolveSeoLocale(locale: string): Locale {
  return routing.locales.includes(locale as Locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}

export function absoluteUrl(
  pathname: string,
  siteUrl: string = getSiteUrl(),
): string {
  return new URL(pathname, siteUrl).toString();
}

export function localizedPath(page: PublicPage, locale: Locale): string {
  const pathname = routing.pathnames[pageHrefs[page]];
  const localized = typeof pathname === "string" ? pathname : pathname[locale];
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;

  return localized === "/" ? prefix || "/" : `${prefix}${localized}`;
}

export function opengraphImagePath(locale: Locale): string {
  return locale === routing.defaultLocale
    ? "/opengraph-image"
    : `/${locale}/opengraph-image`;
}

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: "image/png";
}

export function opengraphImage(
  locale: Locale,
  alt: string,
  siteUrl: string = getSiteUrl(),
): SeoImage {
  return {
    url: absoluteUrl(opengraphImagePath(locale), siteUrl),
    width: OG_IMAGE_SIZE.width,
    height: OG_IMAGE_SIZE.height,
    alt,
    type: "image/png",
  };
}

export interface PageMetadataOptions {
  title?: string;
  description?: string;
  siteUrl?: string;
}

export function buildPageMetadata(
  page: PublicPage,
  locale: Locale,
  options: PageMetadataOptions = {},
): Metadata {
  const copy = pageMetadataCopy[page][locale];
  const title = options.title ?? copy.title;
  const description = options.description ?? copy.description;
  const siteUrl = options.siteUrl ?? getSiteUrl();
  const canonical = absoluteUrl(localizedPath(page, locale), siteUrl);
  const languages = Object.fromEntries(
    routing.locales.map((item) => [
      item,
      absoluteUrl(localizedPath(page, item), siteUrl),
    ]),
  );
  const image = opengraphImage(locale, title, siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: OG_LOCALES[locale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const SCHEMA_DAYS: Record<Weekday, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export interface RestaurantOpeningHours {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface RestaurantJsonLdData {
  "@context": "https://schema.org";
  "@type": "Restaurant";
  "@id": string;
  name: string;
  description: string;
  url: string;
  image: string;
  hasMenu: string;
  telephone: string;
  priceRange: string;
  servesCuisine: string[];
  acceptsReservations: boolean;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    postalCode: string;
    addressLocality: string;
    addressCountry: string;
  };
  geo: {
    "@type": "GeoCoordinates";
    latitude: number;
    longitude: number;
  };
  openingHoursSpecification: RestaurantOpeningHours[];
  inLanguage: Locale;
}

function buildOpeningHours(): RestaurantOpeningHours[] {
  const groups = new Map<string, string[]>();

  for (const day of weekdays) {
    for (const interval of openingHours.days[day]) {
      const key = `${interval.open}-${interval.close}`;
      groups.set(key, [...(groups.get(key) ?? []), SCHEMA_DAYS[day]]);
    }
  }

  return [...groups.entries()].map(([key, days]) => {
    const [opens, closes] = key.split("-");
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens,
      closes,
    };
  });
}

export function restaurantJsonLd(
  locale: Locale,
  siteUrl: string = getSiteUrl(),
): RestaurantJsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": absoluteUrl("/#restaurant", siteUrl),
    name: SITE_NAME,
    description: pageMetadataCopy.home[locale].description,
    url: absoluteUrl(localizedPath("home", locale), siteUrl),
    image: absoluteUrl(opengraphImagePath(locale), siteUrl),
    hasMenu: absoluteUrl(localizedPath("menu", locale), siteUrl),
    telephone: siteConfig.phones[0],
    priceRange: "€€",
    servesCuisine: ["Sushi", "Japanese", "Vietnamese", "Asian"],
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.postalCode,
      addressLocality: siteConfig.address.city,
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.map.latitude,
      longitude: siteConfig.map.longitude,
    },
    openingHoursSpecification: buildOpeningHours(),
    inLanguage: locale,
  };
}

export function serializeJsonLd(data: unknown): string {
  return (JSON.stringify(data) ?? "").replace(/</g, "\\u003c");
}

const SITEMAP_PAGE_META: Record<
  PublicPage,
  { changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }
> = {
  home: { changeFrequency: "weekly", priority: 1 },
  menu: { changeFrequency: "weekly", priority: 0.9 },
  visit: { changeFrequency: "monthly", priority: 0.8 },
  about: { changeFrequency: "monthly", priority: 0.6 },
  contact: { changeFrequency: "monthly", priority: 0.6 },
  impressum: { changeFrequency: "yearly", priority: 0.3 },
  datenschutz: { changeFrequency: "yearly", priority: 0.3 },
  allergene: { changeFrequency: "yearly", priority: 0.4 },
};

export function buildSitemap(
  siteUrl: string = getSiteUrl(),
): MetadataRoute.Sitemap {
  return publicPages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(localizedPath(page, locale), siteUrl),
      changeFrequency: SITEMAP_PAGE_META[page].changeFrequency,
      priority: SITEMAP_PAGE_META[page].priority,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((item) => [
            item,
            absoluteUrl(localizedPath(page, item), siteUrl),
          ]),
        ),
      },
    })),
  );
}

export function buildRobots(
  siteUrl: string = getSiteUrl(),
): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml", siteUrl),
  };
}
