import { Phone } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  mainCategories,
  mainMenu,
  siteConfig,
  sushiCategories,
  sushiMenu,
} from "@/content";
import type { Locale } from "@/content/types";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata, resolveSeoLocale } from "@/lib/seo";

const copy: Record<Locale, { eyebrow: string }> = {
  de: { eyebrow: "Sushi zuerst" },
  en: { eyebrow: "Sushi first" },
  vi: { eyebrow: "Sushi là chính" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata("menu", resolveSeoLocale(locale));
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "menu" });
  const visit = await getTranslations({ locale, namespace: "visit" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const common = await getTranslations({ locale, namespace: "common" });

  const phone = siteConfig.phones[0];

  return (
    <>
      <Section className="border-b border-line pt-10 pb-8 sm:pt-14 sm:pb-10">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">
                {copy[locale].eyebrow}
              </p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-[-0.04em] text-balance text-ink sm:text-5xl">
                {t("title")}
              </h1>
            </div>

            <div className="flex flex-col items-start gap-4 lg:pb-1">
              <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">
                {t("intro")}
              </p>
              <Link
                href="/allergene"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                {t("allergens")}
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <MenuExplorer
        sushiCategories={sushiCategories}
        sushiMenu={sushiMenu}
        kitchenCategories={mainCategories}
        kitchenMenu={mainMenu}
      />

      <Section className="pt-4 pb-16 sm:pb-20">
        <Container>
          <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                {visit("reserveTitle")}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                {visit("reserveNote")}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={{ pathname: "/besuch", hash: "reservieren" }}
                className={buttonClass()}
              >
                {nav("reserve")}
              </Link>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                aria-label={`${common("call")}: ${phone}`}
                className={buttonClass({ variant: "secondary" })}
              >
                <Phone size={16} aria-hidden="true" />
                {phone}
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
