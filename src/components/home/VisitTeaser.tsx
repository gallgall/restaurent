import { ArrowRight, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MapCard } from "@/components/visit/MapCard";
import { OpeningHoursTable } from "@/components/visit/OpeningHoursTable";
import { siteConfig } from "@/content";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { homeCopy } from "./copy";
import { mapsUrl, telHref } from "./links";

export function VisitTeaser() {
  const locale = useLocale() as Locale;
  const t = useTranslations("visit");
  const common = useTranslations("common");
  const copy = homeCopy[locale].visit;

  return (
    <section
      aria-labelledby="visit-title"
      className="border-b border-line bg-surface py-20 sm:py-24"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div className="reveal min-w-0">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2
            id="visit-title"
            className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {t("title")}
          </h2>

          <p className="mt-7 font-display text-2xl leading-snug font-semibold tracking-[-0.04em] sm:text-3xl">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.postalCode} {siteConfig.address.city}
          </p>
          <p className="mt-2 text-sm text-muted">
            Neulindenau · {common("directions")}{" "}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
            >
              <MapPin size={13} aria-hidden="true" />
              Google Maps
            </a>
          </p>

          <div className="mt-8">
            <h3 className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase">
              {t("phone")}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {siteConfig.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={telHref(phone)}
                    className="inline-flex items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                  >
                    <Phone size={15} aria-hidden="true" className="text-accent" />
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase">
              {t("hours")}
            </h3>
            <p className="mt-2 text-sm font-semibold text-ink">
              {siteConfig.hoursNote[locale]}
            </p>
            <OpeningHoursTable
              locale={locale}
              caption={t("hours")}
              className="mt-3 max-w-sm"
            />
            <Link
              href="/besuch"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:underline"
            >
              {copy.hoursLink}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <Link
            href={{ pathname: "/besuch", hash: "reservieren" }}
            className={buttonClass({ size: "lg", className: "mt-8" })}
          >
            {copy.reserveCta}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="reveal min-w-0" style={{ transitionDelay: "80ms" }}>
          <MapCard
            locale={locale}
            loadLabel={t("mapLoad")}
            noteLabel={t("mapNote")}
          />
        </div>
      </Container>
    </section>
  );
}
