import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { AboutContent, type AboutLabels } from "@/components/about/AboutContent";
import { routing } from "@/i18n/routing";
import { buildPageMetadata, resolveSeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata("about", resolveSeoLocale(locale));
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [nav, common, visit, home, menu] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "visit" }),
    getTranslations({ locale, namespace: "home" }),
    getTranslations({ locale, namespace: "menu" }),
  ]);

  const labels: AboutLabels = {
    about: nav("about"),
    menu: home("ctaMenu"),
    reserve: nav("reserve"),
    reserveTitle: visit("reserveTitle"),
    reserveNote: visit("reserveNote"),
    call: common("call"),
    allergens: menu("allergens"),
  };

  return <AboutContent locale={locale} labels={labels} />;
}
