import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Ticker } from "@/components/home/Ticker";
import { homeCopy } from "@/components/home/copy";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { Container } from "@/components/ui/Container";
import { PageHead } from "@/components/ui/PageHead";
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
      <PageHead
        eyebrow={copy[currentLocale].eyebrow}
        title={t("title")}
        lede={t("intro")}
      />

      <Ticker items={homeCopy[currentLocale].ticker} />

      <MenuExplorer
        sushiCategories={sushiCategories}
        sushiMenu={sushiMenu}
        kitchenCategories={mainCategories}
        kitchenMenu={mainMenu}
        allergensLink={
          <Link
            href="/allergene"
            className="text-xs font-semibold text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent"
          >
            {t("allergens")}
          </Link>
        }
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
