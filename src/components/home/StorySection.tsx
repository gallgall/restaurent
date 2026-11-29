import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { homeCopy } from "./copy";

export function StorySection() {
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].story;

  return (
    <Section
      ariaLabelledby="story-title"
      className="border-y border-line bg-surface"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-line bg-bg">
            <Image
              src="/images/story.jpg"
              alt={copy.imageAlt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-[11px] tracking-[0.12em] text-muted uppercase">
            {copy.caption}
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
            {copy.eyebrow}
          </p>
          <h2
            id="story-title"
            className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-balance sm:text-4xl"
          >
            {copy.heading}
          </h2>
          {copy.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 text-sm leading-7 text-muted sm:text-base"
            >
              {paragraph}
            </p>
          ))}
          <Link
            href="/ueber-uns"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
          >
            {copy.linkLabel}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
