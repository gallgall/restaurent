import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ContactContent, type ContactLabels } from "@/components/contact/ContactContent";
import { routing } from "@/i18n/routing";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [nav, common, visit] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "visit" }),
  ]);

  const labels: ContactLabels = {
    contact: nav("contact"),
    visit: nav("visit"),
    address: visit("address"),
    hours: visit("hours"),
    phone: visit("phone"),
    directions: common("directions"),
    call: common("call"),
    reserve: nav("reserve"),
    reserveTitle: visit("reserveTitle"),
    reserveNote: visit("reserveNote"),
  };

  return <ContactContent locale={locale} labels={labels} />;
}
