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
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].hero;
  const title = t("title");
  const accent = t("titleAccent");
  const hasAccent = accent.length > 0 && title.endsWith(accent);
  const lead = hasAccent
    ? title.slice(0, title.length - accent.length).trimEnd()
    : title;

  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="hero-media">
        <Image
          src="/images/hero.jpg"
          alt={copy.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <span className="hero-sticker" aria-hidden="true">
        {copy.stickerTop}
        <br />
        {copy.stickerBottom}
      </span>
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="scroll-line" />
      </div>

      <Container className="hero-inner">
        <div className="hero-copy">
          <OpenStatus variant="hero" />

          <p className="eyebrow eyebrow--hero mt-6">{t("eyebrow")}</p>

          <h1 id="hero-title" className="hero-title">
            {hasAccent ? (
              <>
                {lead}{" "}
                <span className="accent">{accent}</span>
              </>
            ) : (
              title
            )}
          </h1>

          <p className="hero-sub max-w-[54ch] text-base leading-7 sm:text-lg">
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
                variant: "outline",
                size: "lg",
                className:
                  "w-full border-white/40 bg-transparent text-[#f6f2e7] hover:border-white hover:bg-white/10 sm:w-auto",
              })}
            >
              {t("ctaReserve")}
            </Link>
          </div>

          <div className="hero-meta mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors"
            >
              <MapPin size={15} aria-hidden="true" className="opacity-80" />
              {addressLine}
            </a>
            <a
              href={telHref(siteConfig.phones[0])}
              className="inline-flex items-center gap-2 transition-colors"
            >
              <Phone size={15} aria-hidden="true" className="opacity-80" />
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
