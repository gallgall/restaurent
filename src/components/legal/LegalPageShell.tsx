import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

import { NoticeCard } from "./NoticeCard";
import type { NoticeCopy } from "./copy";

export function LegalPageShell({
  eyebrow,
  title,
  lede,
  notice,
  authoritative,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  notice: NoticeCopy;
  authoritative: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-bg">
      <Container className="pt-14 pb-10 sm:pt-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.04em] text-balance text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            {lede}
          </p>
          <NoticeCard title={notice.title} className="mt-8">
            {notice.body}
          </NoticeCard>
          <p className="mt-4 text-xs leading-5 text-muted">{authoritative}</p>
          <p className="mt-2 text-xs leading-5 text-muted">{updated}</p>
        </div>
      </Container>

      <Section className="border-t border-line pt-12 pb-16 sm:pt-14 sm:pb-24">
        <Container>
          <div className="max-w-3xl">{children}</div>
        </Container>
      </Section>
    </div>
  );
}
