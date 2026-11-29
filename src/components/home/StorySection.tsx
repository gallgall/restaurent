import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

import { homeCopy } from "./copy";

export function StorySection() {
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].story;

  return (
    <section
      aria-labelledby="story-title"
      className="border-b border-line bg-surface py-20 sm:py-24"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <figure className="reveal relative min-w-0">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-bg shadow-[0_24px_60px_-42px_rgba(0,0,0,0.9)]">
              <Image
                src="/images/story.jpg"
                alt={copy.imageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <span className="story-sticker" aria-hidden="true">
              {copy.stickerTop}
              <br />
              {copy.stickerBottom}
            </span>
          </div>
          <figcaption className="mt-3 text-[0.72rem] tracking-[0.02em] text-muted">
            {copy.caption}
          </figcaption>
        </figure>

        <div className="reveal min-w-0" style={{ transitionDelay: "80ms" }}>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2
            id="story-title"
            className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {copy.heading}
          </h2>
          {copy.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 max-w-[56ch] text-sm leading-7 text-muted sm:text-base"
            >
              {paragraph}
            </p>
          ))}
          <Link
            href="/ueber-uns"
            className="group mt-7 inline-flex items-center gap-2 border-b border-accent/40 pb-1 text-sm font-semibold text-accent transition-colors hover:border-accent"
          >
            {copy.linkLabel}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
