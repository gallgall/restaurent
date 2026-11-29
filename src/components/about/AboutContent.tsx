import { ArrowRight, Fish, Info, Leaf, UtensilsCrossed } from "lucide-react";
import Image from "next/image";

import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { PageHead } from "@/components/ui/PageHead";
import { ReserveBand } from "@/components/ui/ReserveBand";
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
      <PageHead eyebrow={labels.about} title={copy.title} lede={copy.lede}>
        <OpenStatus />
        <p className="flex max-w-2xl items-start gap-2 rounded-[var(--radius)] border border-line bg-surface px-4 py-3 text-xs leading-5 text-muted">
          <Info
            size={14}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-accent"
          />
          <span>{copy.provisional}</span>
        </p>
      </PageHead>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">{copy.storyEyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.045em]">
              {copy.storyTitle}
            </h2>
            <div className="mt-5 grid gap-4 text-base leading-7 text-muted">
              {copy.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              href="/speisekarte"
              className={buttonClass({
                variant: "secondary",
                className: "mt-7",
              })}
            >
              {labels.menu}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <figure className="reveal min-w-0" style={{ transitionDelay: "80ms" }}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[16px] border border-line bg-surface shadow-[0_24px_60px_-42px_rgba(0,0,0,0.9)]">
              <Image
                src="/images/interior.jpg"
                alt={copy.storyImageAlt}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.72rem] text-muted">
              {copy.storyImageCaption}
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <figure className="reveal order-last min-w-0 lg:order-first">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-bg shadow-[0_24px_60px_-42px_rgba(0,0,0,0.9)]">
              <Image
                src="/images/story.jpg"
                alt={copy.ingredientsImageAlt}
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.72rem] text-muted">
              {copy.ingredientsImageCaption}
            </figcaption>
          </figure>

          <div className="reveal min-w-0" style={{ transitionDelay: "80ms" }}>
            <p className="eyebrow">{copy.ingredientsEyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.045em]">
              {copy.ingredientsTitle}
            </h2>
            <div className="mt-5 grid gap-4 text-base leading-7 text-muted">
              {copy.ingredientsParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 rounded-[var(--radius)] border border-line bg-bg p-4">
              <p className="text-sm leading-6 text-muted">
                {copy.allergensNote}
              </p>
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
      </section>

      <section
        aria-labelledby="about-values-title"
        className="py-20 sm:py-24"
      >
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow">{copy.valuesEyebrow}</p>
            <h2
              id="about-values-title"
              className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
            >
              {copy.valuesTitle}
            </h2>
          </div>

          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {copy.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Leaf;
              return (
                <li key={value.title} className="border-t-2 border-accent pt-6">
                  <span className="inline-grid size-11 place-items-center rounded-full bg-accent/10 text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {value.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <ReserveBand cta={labels.reserve} />
    </>
  );
}
