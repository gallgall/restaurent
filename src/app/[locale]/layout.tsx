import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { MobileBar } from "@/components/layout/MobileBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { Reveal } from "@/components/ui/Reveal";
import { routing } from "@/i18n/routing";
import { bodyFont, displayFont } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/seo";

import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "3S Sushi Leipzig",
  description: "Sushi & vietnamesische Küche in Leipzig-Neulindenau.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html
      lang={locale}
      className={`${displayFont.variable} ${bodyFont.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#0a0f0c" />
        <ThemeScript />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
          >
            {t("skip")}
          </a>
          <div className="grain" aria-hidden="true" />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <MobileBar />
          <Reveal />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
