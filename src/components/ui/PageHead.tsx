import type { ReactNode } from "react";

import { Container } from "./Container";

/** Editorial page header shared by menu, visit, about, contact and legal pages. */
export function PageHead({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-head border-b border-line">
      <Container className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-ink">
            {title}
          </h1>
        </div>

        {lede || children ? (
          <div className="flex flex-col items-start gap-4 lg:pb-2">
            {lede ? (
              <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
                {lede}
              </p>
            ) : null}
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
