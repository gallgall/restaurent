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
  email: "info@3ssushi.de",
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
    de: "Täglich 11:00–21:00",
    en: "Daily 11:00–21:00",
    vi: "Hằng ngày 11:00–21:00",
  },
};
