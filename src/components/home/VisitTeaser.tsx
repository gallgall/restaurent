import { ArrowRight, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { MapCard } from "@/components/visit/MapCard";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/content";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { homeCopy } from "./copy";
import { mapsUrl, telHref } from "./links";

export function VisitTeaser() {
  const locale = useLocale() as Locale;
  const t = useTranslations("visit");
  const common = useTranslations("common");
  const nav = useTranslations("nav");
  const copy = homeCopy[locale].visit;

  return (
    <Section ariaLabelledby="visit-title" className="border-t border-line">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:gap-10">
          <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
              {copy.eyebrow}
            </p>
            <h2
              id="visit-title"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {t("title")}
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                  {t("address")}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.postalCode} {siteConfig.address.city}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                >
                  <MapPin size={13} aria-hidden="true" />
                  {common("directions")}
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                  {t("hours")}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink">
                  {siteConfig.hoursNote[locale]}
                </p>
                <Link
                  href="/besuch"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                >
                  {copy.hoursLink}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className="sm:col-span-2">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                  {t("phone")}
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {siteConfig.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={telHref(phone)}
                        className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                      >
                        <Phone size={13} aria-hidden="true" />
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-accent p-6 text-accent-ink sm:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 size-48 rounded-full border border-accent-ink/15"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-4 size-32 rounded-full border border-accent-ink/15"
            />

            <p className="relative text-[11px] font-semibold tracking-[0.16em] uppercase">
              {nav("reserve")}
            </p>
            <h3 className="relative mt-3 font-display text-3xl font-bold tracking-[-0.03em]">
              {t("reserveTitle")}
            </h3>
            <p className="relative mt-3 max-w-sm text-sm leading-6">
              {t("reserveNote")}
            </p>

            <div className="relative mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={{ pathname: "/besuch", hash: "reservieren" }}
                className={buttonClass({
                  size: "lg",
                  className:
                    "w-full bg-accent-ink text-accent hover:bg-accent-ink/90 sm:w-auto",
                })}
              >
                {copy.reserveCta}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={telHref(siteConfig.phones[0])}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-accent-ink/30 px-6 text-base font-semibold text-accent-ink transition-colors hover:border-accent-ink sm:w-auto"
              >
                <Phone size={17} aria-hidden="true" />
                {siteConfig.phones[0]}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <MapCard
            locale={locale}
            loadLabel={t("mapLoad")}
            noteLabel={t("mapNote")}
          />
        </div>
      </Container>
    </Section>
  );
}
