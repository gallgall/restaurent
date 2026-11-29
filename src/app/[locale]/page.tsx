import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { RestaurantJsonLd } from "@/components/seo/JsonLd";
import { SignatureDishes } from "@/components/home/SignatureDishes";
import { StorySection } from "@/components/home/StorySection";
import { UspStrip } from "@/components/home/UspStrip";
import { VisitTeaser } from "@/components/home/VisitTeaser";
import { buildPageMetadata, resolveSeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata("home", resolveSeoLocale(locale));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <RestaurantJsonLd locale={resolveSeoLocale(locale)} />
      <Hero />
      <UspStrip />
      <SignatureDishes />
      <StorySection />
      <Gallery />
      <VisitTeaser />
    </>
  );
}
