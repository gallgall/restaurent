import { useLocale } from "next-intl";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import type { Locale } from "@/content/types";

import { homeCopy } from "./copy";

export function Gallery() {
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].gallery;

  return (
    <section
      aria-labelledby="gallery-title"
      className="border-b border-line py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2
              id="gallery-title"
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
            >
              {copy.heading}
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="text-[0.7rem] font-bold tracking-[0.14em] text-muted uppercase"
          >
            {copy.swipe}
          </span>
        </div>

        <div
          role="region"
          aria-label={copy.label}
          tabIndex={0}
          className="gallery-rail reveal mt-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {copy.images.map((image, index) => (
            <figure
              key={image.src}
              className="gallery-card group relative overflow-hidden rounded-[16px] border border-line bg-surface-2"
              style={{ transitionDelay: `${index * 45}ms` }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 300px, 74vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </figure>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted">{copy.note}</p>
      </Container>
    </section>
  );
}
