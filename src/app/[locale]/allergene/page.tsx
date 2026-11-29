import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AllergenPage } from "@/components/legal/AllergenPage";
import { allergenCopy, resolveLocale } from "@/components/legal/copy";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = allergenCopy[locale];

  return buildPageMetadata("allergene", locale, {
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function AllergeneRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  setRequestLocale(locale);
  const [menu, nav] = await Promise.all([
    getTranslations({ locale, namespace: "menu" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  return (
    <AllergenPage
      locale={locale}
      title={menu("allergens")}
      menuLabel={nav("menu")}
    />
  );
}
