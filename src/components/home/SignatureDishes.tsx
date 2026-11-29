import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { sushiCategories, sushiMenu } from "@/content/menu/sushi";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { formatPriceCents } from "@/lib/format";

import { homeCopy } from "./copy";

const signatureIds = ["S13", "S8", "Sp1", "U4"] as const;

function findSignature(id: string) {
  const item = sushiMenu.find((entry) => entry.id === id);
  if (!item) {
    throw new Error(`Missing signature sushi item: ${id}`);
  }
  return item;
}

export function SignatureDishes() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const copy = homeCopy[locale].signature;
  const signatures = signatureIds.map(findSignature);
  const categoryNames = new Map(
    sushiCategories.map((category) => [category.id, category.name[locale]]),
  );

  return (
    <Section ariaLabelledby="signature-title">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
              {copy.eyebrow}
            </p>
            <h2
              id="signature-title"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {t("signature")}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
              {copy.intro}
            </p>
          </div>
          <Link
            href="/speisekarte"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
          >
            {copy.linkLabel}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {signatures.map((item, index) => (
            <li key={item.id} className="min-w-0">
              <Link
                href="/speisekarte"
                className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full border border-accent/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 -right-2 size-20 rounded-full border border-accent/20"
                />

                <div className="relative flex items-center justify-between gap-2">
                  <span className="truncate rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-muted uppercase">
                    {categoryNames.get(item.categoryId) ?? "Sushi"}
                  </span>
                  <span aria-hidden="true" className="font-display text-[11px] text-muted">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative mt-10">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                    {item.name[locale]}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
                    {item.description[locale]}
                  </p>
                </div>

                <div className="relative mt-6 flex flex-1 flex-col justify-end">
                  <ul className="flex flex-wrap gap-1.5">
                    {item.variants.map((variant) => (
                      <li
                        key={variant.id}
                        className="rounded-full border border-line bg-bg/60 px-2.5 py-1 text-[11px] text-ink"
                      >
                        {variant.id !== "standard" ? (
                          <span className="text-muted">
                            {variant.label[locale]} ·{" "}
                          </span>
                        ) : null}
                        <span className="font-semibold">
                          {formatPriceCents(variant.priceCents, locale)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
                    <span className="text-muted">{copy.cardLinkLabel}</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs text-muted">{copy.priceNote}</p>
      </Container>
    </Section>
  );
}
