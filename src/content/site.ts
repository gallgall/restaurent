import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "3S Sushi",
  address: {
    street: "Lützner Str. 133",
    postalCode: "04179",
    city: "Leipzig",
    country: "Deutschland",
  },
  phones: ["0341 24706728", "0341 24841334"],
  email: null,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  map: {
    latitude: 51.331022,
    longitude: 12.3177445,
  },
  socials: {
    instagram: null,
    facebook: null,
  },
  hoursNote: {
    de: "Täglich 12:00–22:00 (vorläufig)",
    en: "Daily 12:00–22:00 (provisional)",
    vi: "Hằng ngày 12:00–22:00 (tạm thời)",
  },
};
