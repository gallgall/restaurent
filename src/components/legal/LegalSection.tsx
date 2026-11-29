import type { ReactNode } from "react";

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <h2
        id={id}
        className="font-display text-2xl font-bold tracking-[-0.02em] text-ink"
      >
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}
