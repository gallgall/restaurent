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
  notice?: NoticeCopy;
  authoritative: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-bg">
      <Container className="pt-12 pb-12 sm:pt-16">
        <div className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-ink">
            {title}
          </h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            {lede}
          </p>
          {notice ? (
            <NoticeCard title={notice.title} className="mt-8">
              {notice.body}
            </NoticeCard>
          ) : null}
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
