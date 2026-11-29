import Image from "next/image";

import { Container } from "@/components/ui/Container";

import type { MenuSectionCopy } from "./copy";

export function MenuHero({
  id,
  copy,
  count,
  priority = false,
}: {
  id: string;
  copy: MenuSectionCopy;
  count: number;
  priority?: boolean;
}) {
  const titleId = `${id}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="relative isolate flex min-h-[260px] items-end overflow-hidden sm:min-h-[340px]"
    >
      <Image
        src={copy.imageSrc}
        alt={copy.imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
      />
      <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#f6f2e7] uppercase backdrop-blur">
        {copy.symbol}
      </span>
      <Container className="relative z-10 pt-24 pb-8 sm:pb-10">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-pop uppercase">
          {copy.kicker}
        </p>
        <h2
          id={titleId}
          className="mt-2 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.045em] text-[#f6f2e7]"
        >
          {copy.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#f6f2e7]/80">
          <span>{copy.count(count)}</span>
          <span aria-hidden="true"> · </span>
          {copy.intro}
        </p>
      </Container>
    </section>
  );
}
