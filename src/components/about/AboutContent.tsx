import { ArrowRight, Fish, Info, Leaf, Phone, UtensilsCrossed } from "lucide-react";
import Image from "next/image";

import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { aboutCopy } from "./copy";

export interface AboutLabels {
  about: string;
  menu: string;
  reserve: string;
  reserveTitle: string;
  reserveNote: string;
  call: string;
  allergens: string;
}

const valueIcons = [Fish, Leaf, UtensilsCrossed] as const;

export function AboutContent({
  locale,
  labels,
}: {
  locale: Locale;
  labels: AboutLabels;
}) {
  const copy = aboutCopy[locale];

  return (
    <>
      <Section className="pt-14 pb-10 sm:pt-20">
        <Container>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {labels.about}
            </p>
            <OpenStatus />
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{copy.lede}</p>
          <p className="mt-6 flex max-w-2xl items-start gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-5 text-muted">
            <Info size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
            <span>{copy.provisional}</span>
          </p>
        </Container>
      </Section>

      <Section className="pt-4">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {copy.storyEyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {copy.storyTitle}
            </h2>
            <div className="mt-5 grid gap-4 text-base leading-7 text-muted">
              {copy.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              href="/speisekarte"
              className={buttonClass({ variant: "secondary", className: "mt-7" })}
            >
              {labels.menu}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="relative aspect-[3/2]">
              <Image
                src="/images/interior.jpg"
                alt={copy.storyImageAlt}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs text-muted">
              {copy.storyImageCaption}
            </figcaption>
          </figure>
        </Container>
      </Section>

      <Section className="border-y border-line bg-surface">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <figure className="order-last overflow-hidden rounded-2xl border border-line bg-bg lg:order-first">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/story.jpg"
                alt={copy.ingredientsImageAlt}
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs text-muted">
              {copy.ingredientsImageCaption}
            </figcaption>
          </figure>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {copy.ingredientsEyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {copy.ingredientsTitle}
            </h2>
            <div className="mt-5 grid gap-4 text-base leading-7 text-muted">
              {copy.ingredientsParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-line bg-bg p-4">
              <p className="text-sm leading-6 text-muted">{copy.allergensNote}</p>
              <Link
                href="/allergene"
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                {labels.allergens}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section ariaLabelledby="about-values-title">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {copy.valuesEyebrow}
            </p>
            <h2
              id="about-values-title"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {copy.valuesTitle}
            </h2>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {copy.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Leaf;
              return (
                <li
                  key={value.title}
                  className="rounded-2xl border border-line bg-surface p-6"
                >
                  <span className="inline-grid size-11 place-items-center rounded-full bg-accent/10 text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{value.body}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section className="bg-accent text-accent-ink">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase opacity-80">
              {copy.ctaEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {labels.reserveTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 opacity-90">
              {labels.reserveNote}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={{ pathname: "/besuch", hash: "reservieren" }}
              className={buttonClass({
                variant: "secondary",
                size: "lg",
                className:
                  "border-transparent bg-accent-ink text-accent hover:border-transparent hover:opacity-90 focus-visible:outline-accent-ink",
              })}
            >
              {labels.reserve}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={toTelHref(siteConfig.phones[0])}
              className={buttonClass({
                variant: "outline",
                size: "lg",
                className:
                  "border-accent-ink/40 text-accent-ink hover:border-accent-ink focus-visible:outline-accent-ink",
              })}
            >
              <Phone size={16} aria-hidden="true" />
              <span className="sr-only">{labels.call}: </span>
              {siteConfig.phones[0]}
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
