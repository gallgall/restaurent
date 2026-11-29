import { ArrowRight, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { siteConfig } from "@/content";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { homeCopy } from "./copy";
import { addressLine, mapsUrl, telHref } from "./links";

export function Hero() {
  const t = useTranslations("home");
  const common = useTranslations("common");
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].hero;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--surface-2),transparent_58%)]"
      />

      <Container className="relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <OpenStatus />
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              <MapPin size={13} aria-hidden="true" className="shrink-0" />
              <span className="truncate">{addressLine}</span>
            </span>
          </div>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
            {t("eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl"
          >
            {t("title")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            {t("lede")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/speisekarte"
              className={buttonClass({
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              {t("ctaMenu")}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href={{ pathname: "/besuch", hash: "reservieren" }}
              className={buttonClass({
                variant: "secondary",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              {t("ctaReserve")}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <MapPin size={15} aria-hidden="true" />
              {common("directions")}
            </a>
            <a
              href={telHref(siteConfig.phones[0])}
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <Phone size={15} aria-hidden="true" />
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-line bg-surface">
            <Image
              src="/images/interior.jpg"
              alt={copy.imageAlt}
              fill
              priority
              sizes="(min-width: 1200px) 540px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/15 to-transparent"
            />
            <p className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-bg/70 px-3 py-1 text-[11px] text-ink backdrop-blur">
              {copy.imageCaption}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute -top-4 -right-2 rotate-6 rounded-2xl bg-accent px-4 py-3 text-center font-display text-sm leading-tight font-bold text-accent-ink shadow-lg sm:-right-4"
          >
            {copy.stickerTop}
            <br />
            {copy.stickerBottom}
          </div>
        </div>
      </Container>
    </section>
  );
}
