import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["de", "en", "vi"],
  defaultLocale: "de",
  localePrefix: "as-needed",
  localeCookie: false,
  pathnames: {
    "/": "/",
    "/speisekarte": { de: "/speisekarte", en: "/menu", vi: "/thuc-don" },
    "/besuch": { de: "/besuch", en: "/visit", vi: "/ghe-tham" },
    "/ueber-uns": { de: "/ueber-uns", en: "/about", vi: "/ve-chung-toi" },
    "/kontakt": { de: "/kontakt", en: "/contact", vi: "/lien-he" },
    "/impressum": "/impressum",
    "/datenschutz": "/datenschutz",
    "/allergene": "/allergene",
  },
});
