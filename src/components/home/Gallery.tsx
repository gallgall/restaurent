import { useLocale } from "next-intl";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/content/types";

import { homeCopy } from "./copy";

export function Gallery() {
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].gallery;

  return (
    <Section ariaLabelledby="gallery-title">
      <Container>
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
            {copy.eyebrow}
          </p>
          <h2
            id="gallery-title"
            className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
          >
            {copy.heading}
          </h2>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {copy.images.map((image) => (
            <li
              key={image.src}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs text-muted">{copy.note}</p>
      </Container>
    </Section>
  );
}
