import { ArrowUpRight, Clock, Phone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container } from "@/components/ui/Container";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { Section } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { MapCard } from "@/components/visit/MapCard";
import { OpeningHoursTable } from "@/components/visit/OpeningHoursTable";
import { ReservationForm } from "@/components/visit/ReservationForm";
import { getDirectionsUrl, toTelHref } from "@/components/visit/contact";
import { visitCopy } from "@/components/visit/copy";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/content/types";
import { getPathname } from "@/i18n/navigation";
import { buildPageMetadata, resolveSeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata("visit", resolveSeoLocale(locale));
}

export default async function VisitPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const currentLocale = locale as Locale;
  const copy = visitCopy[currentLocale] ?? visitCopy.de;
  const t = await getTranslations({ locale, namespace: "visit" });
  const common = await getTranslations({ locale, namespace: "common" });
  const privacyHref = getPathname({
    locale: currentLocale,
    href: "/datenschutz",
  });
  const directionsUrl = getDirectionsUrl();

  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="py-14 sm:py-20">
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            {copy.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-balance sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{copy.intro}</p>
          <div className="mt-6">
            <OpenStatus />
          </div>
        </Container>
      </section>

      <Section ariaLabelledby="visit-address">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
              {t("address")}
            </p>
            <h2
              id="visit-address"
              className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {siteConfig.address.street}
            </h2>
            <address className="mt-3 not-italic">
              <span className="block text-lg text-muted">
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </span>
            </address>
            <p className="mt-2 text-sm text-muted">{copy.addressNote}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={toTelHref(phone)}
                  aria-label={`${t("phone")}: ${phone}`}
                  className={buttonClass({ variant: "secondary", size: "sm" })}
                >
                  <Phone size={15} aria-hidden="true" />
                  {phone}
                </a>
              ))}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonClass({ size: "sm" })}
              >
                {common("directions")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10">
              <div className="flex items-center gap-2">
                <Clock size={16} aria-hidden="true" className="text-accent" />
                <h2 id="visit-hours" className="text-xl font-bold">
                  {t("hours")}
                </h2>
              </div>
              <OpeningHoursTable
                locale={currentLocale}
                caption={t("hours")}
                className="mt-4"
              />
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <MapCard
              locale={currentLocale}
              loadLabel={t("mapLoad")}
              noteLabel={t("mapNote")}
            />
          </div>
        </Container>
      </Section>

      <Section
        id="reservieren"
        ariaLabelledby="reserve-title"
        className="scroll-mt-24 border-t border-line bg-surface"
      >
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
              {copy.reserveEyebrow}
            </p>
            <h2
              id="reserve-title"
              className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {t("reserveTitle")}
            </h2>
            <p className="mt-4 leading-7 text-muted">{copy.reserveBody}</p>
            <p className="mt-4 text-sm font-medium">{copy.groupNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={toTelHref(phone)}
                  aria-label={`${t("phone")}: ${phone}`}
                  className={buttonClass({ variant: "outline", size: "sm" })}
                >
                  <Phone size={15} aria-hidden="true" />
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <ReservationForm
            locale={currentLocale}
            privacyHref={privacyHref}
            note={t("reserveNote")}
          />
        </Container>
      </Section>
    </>
  );
}
