import { siteConfig } from "@/content/site";
import { toTelHref } from "@/lib/phone";

export { toTelHref };

export function getAddressLine(): string {
  const { street, postalCode, city } = siteConfig.address;
  return `${street}, ${postalCode} ${city}`;
}

export function getDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    getAddressLine(),
  )}`;
}

export function getOsmEmbedUrl(): string {
  const { latitude, longitude } = siteConfig.map;
  const bbox = [
    (longitude - 0.005).toFixed(6),
    (latitude - 0.003).toFixed(6),
    (longitude + 0.005).toFixed(6),
    (latitude + 0.003).toFixed(6),
  ].join(",");
  const params = new URLSearchParams({
    bbox,
    layer: "mapnik",
    marker: `${latitude},${longitude}`,
  });
  return `https://www.openstreetmap.org/export/embed.html?${params.toString()}`;
}

export function getOsmLinkUrl(): string {
  const { latitude, longitude } = siteConfig.map;
  return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`;
}
