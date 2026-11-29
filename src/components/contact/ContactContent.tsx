import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { contactCopy } from "./copy";

export interface ContactLabels {
  contact: string;
  visit: string;
  address: string;
  hours: string;
  phone: string;
  directions: string;
  call: string;
  reserve: string;
  reserveTitle: string;
  reserveNote: string;
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-center gap-2 text-accent">
        <Icon size={18} aria-hidden="true" />
        <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function ContactContent({
  locale,
  labels,
}: {
  locale: Locale;
  labels: ContactLabels;
}) {
  const copy = contactCopy[locale];
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`,
  )}`;
  const primaryPhone = siteConfig.phones[0];
  const callHref = toTelHref(primaryPhone);

  return (
    <>
      <Section className="pt-14 pb-10 sm:pt-20">
        <Container>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {labels.contact}
            </p>
            <OpenStatus />
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{copy.lede}</p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="grid gap-5 sm:grid-cols-2">
            <InfoCard icon={MapPin} title={labels.address}>
              <address className="text-sm leading-6 not-italic">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
                <br />
                <span className="text-muted">{copy.area}</span>
              </address>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                {labels.directions}
                <span className="sr-only"> (Google Maps – {copy.newWindow})</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </InfoCard>

            <InfoCard icon={Phone} title={labels.phone}>
              <ul className="grid gap-2">
                {siteConfig.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={toTelHref(phone)}
                      className="inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-ink hover:text-accent"
                    >
                      <span className="sr-only">{labels.call}: </span>
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-6 text-muted">{copy.phoneNote}</p>
            </InfoCard>

            <InfoCard icon={Clock} title={labels.hours}>
              <p className="text-sm font-semibold leading-6">
                {siteConfig.hoursNote[locale]}
              </p>
              <p className="mt-2 text-xs leading-5 text-muted">{copy.hoursCaveat}</p>
              <Link
                href="/besuch"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                {labels.visit}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </InfoCard>

            <InfoCard icon={Mail} title={copy.emailLabel}>
              {siteConfig.email ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
                >
                  <Mail size={15} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              ) : (
                <>
                  <p className="text-sm leading-6 text-muted">{copy.emailNote}</p>
                  <a
                    href={callHref}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span className="sr-only">{labels.call}: </span>
                    {primaryPhone}
                  </a>
                </>
              )}
            </InfoCard>
          </div>

          <div className="grid gap-5">
            <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="relative aspect-[3/2]">
                <Image
                  src="/images/interior.jpg"
                  alt={copy.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-muted">
                {copy.imageCaption}
              </figcaption>
            </figure>

            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
                {copy.mapTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">{copy.mapBody}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClass({ variant: "secondary", size: "sm" })}
                >
                  {labels.directions}
                  <span className="sr-only"> (Google Maps – {copy.newWindow})</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link
                  href="/besuch"
                  className={buttonClass({ variant: "outline", size: "sm" })}
                >
                  {labels.visit}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-line bg-surface">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {copy.reserveEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {labels.reserveTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
              {labels.reserveNote}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={{ pathname: "/besuch", hash: "reservieren" }}
              className={buttonClass({ size: "lg" })}
            >
              {labels.reserve}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={callHref}
              className={buttonClass({ variant: "outline", size: "lg" })}
            >
              <Phone size={16} aria-hidden="true" />
              <span className="sr-only">{labels.call}: </span>
              {primaryPhone}
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
