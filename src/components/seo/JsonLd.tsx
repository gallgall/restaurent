import type { Locale } from "@/content/types";
import { restaurantJsonLd, serializeJsonLd } from "@/lib/seo";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function RestaurantJsonLd({ locale }: { locale: Locale }) {
  return <JsonLd data={restaurantJsonLd(locale)} />;
}
