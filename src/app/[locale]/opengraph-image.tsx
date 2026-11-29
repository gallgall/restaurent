import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";

import { routing } from "@/i18n/routing";
import { ogImageCopy, OG_IMAGE_SIZE } from "@/lib/seo";

export const alt = "3S Sushi Leipzig – Sushi & vietnamesische Küche";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale;
  const copy = ogImageCopy[locale];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0a0f0c",
          color: "#f5f3ea",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#d4a85a",
          }}
        >
          <span>{copy.eyebrow}</span>
          <span>3S Sushi Leipzig</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {copy.title}
          </span>
          <span style={{ fontSize: 32, color: "#c8c5b8" }}>
            {copy.subtitle}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#9b988c",
          }}
        >
          <span>Lützner Str. 133 · 04179 Leipzig</span>
          <span>3S Sushi Leipzig</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
