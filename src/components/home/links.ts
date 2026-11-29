import { siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";

export const addressLine = `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;

export const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  addressLine,
)}`;

export const telHref = toTelHref;
