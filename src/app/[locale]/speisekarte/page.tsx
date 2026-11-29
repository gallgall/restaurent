import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { Container } from "@/components/ui/Container";
import { ReserveBand } from "@/components/ui/ReserveBand";
import {
  mainCategories,
  mainMenu,
  sushiCategories,
  sushiMenu,
} from "@/content";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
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
  const currentLocale = locale as Locale;

  return (
    <>
      <section className="border-b border-line">
        <Container className="py-8 sm:py-10">
          <p className="eyebrow">{copy[currentLocale].eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-ink">
            {t("title")}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            {t("intro")}
          </p>
          <Link
            href="/allergene"
            className="mt-3 inline-flex text-xs font-semibold text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent"
          >
            {t("allergens")}
          </Link>
        </Container>
      </section>

      <MenuExplorer
        sushiCategories={sushiCategories}
        sushiMenu={sushiMenu}
        kitchenCategories={mainCategories}
        kitchenMenu={mainMenu}
      />

      <div className="border-t border-line">
        <Container className="py-8">
          <p className="max-w-3xl text-xs leading-6 text-muted">
            {t("priceNote")}
          </p>
        </Container>
      </div>

      <ReserveBand />
    </>
  );
}
