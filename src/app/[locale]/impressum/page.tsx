import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ImprintPage } from "@/components/legal/ImprintPage";
import { imprintCopy, resolveLocale } from "@/components/legal/copy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = imprintCopy[resolveLocale(locale)];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function ImpressumRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "legal" });

  return <ImprintPage locale={locale} title={t("imprint")} />;
}
