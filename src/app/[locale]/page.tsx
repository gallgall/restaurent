import { setRequestLocale } from "next-intl/server";

import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { SignatureDishes } from "@/components/home/SignatureDishes";
import { StorySection } from "@/components/home/StorySection";
import { UspStrip } from "@/components/home/UspStrip";
import { VisitTeaser } from "@/components/home/VisitTeaser";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <UspStrip />
      <SignatureDishes />
      <StorySection />
      <Gallery />
      <VisitTeaser />
    </>
  );
}
