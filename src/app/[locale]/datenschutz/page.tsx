import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PrivacyPage } from "@/components/legal/PrivacyPage";
import { privacyCopy, resolveLocale } from "@/components/legal/copy";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const copy = privacyCopy[locale];

  return buildPageMetadata("datenschutz", locale, {
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function DatenschutzRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "legal" });

  return <PrivacyPage locale={locale} title={t("privacy")} />;
}
