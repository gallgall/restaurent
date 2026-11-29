import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AllergenPage } from "@/components/legal/AllergenPage";
import { allergenCopy, resolveLocale } from "@/components/legal/copy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = allergenCopy[resolveLocale(locale)];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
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
