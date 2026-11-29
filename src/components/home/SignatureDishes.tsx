import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { sushiCategories, sushiMenu } from "@/content/menu/sushi";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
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
    <section
      aria-labelledby="signature-title"
      className="border-b border-line py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2
              id="signature-title"
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
            >
              {t("signature")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              {copy.intro}
            </p>
          </div>
          <Link
            href="/speisekarte"
            className="group inline-flex shrink-0 items-center gap-2 self-start border-b border-accent/40 pb-1 text-sm font-semibold text-accent transition-colors hover:border-accent lg:self-auto"
          >
            {copy.linkLabel}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {signatures.map((item, index) => {
            const featured = index === 0;

            return (
              <li
                key={item.id}
                className="reveal min-w-0"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <Link
                  href="/speisekarte"
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[18px] border p-6 transition-all duration-300 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                    featured
                      ? "border-pop bg-pop text-pop-ink shadow-[0_30px_70px_-34px_rgba(217,255,107,0.45)]"
                      : "border-line bg-surface hover:border-accent hover:shadow-[0_30px_70px_-34px_rgba(0,0,0,0.85)]",
                  )}
                >
                  {featured ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-14 size-48 rounded-full border border-pop-ink/15"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-8 -right-6 size-32 rounded-full border border-pop-ink/15"
                      />
                    </>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-10 size-40 rounded-full bg-accent/5"
                    />
                  )}

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "truncate rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] uppercase",
                        featured
                          ? "border-pop-ink/25 text-pop-ink/75"
                          : "border-line text-muted",
                      )}
                    >
                      {categoryNames.get(item.categoryId) ?? "Sushi"}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-display text-5xl leading-none font-semibold tracking-[-0.06em]",
                        featured ? "text-pop-ink/25" : "text-line",
                      )}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <div className="relative mt-10">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">
                      {item.name[locale]}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 line-clamp-3 text-sm leading-6",
                        featured ? "text-pop-ink/75" : "text-muted",
                      )}
                    >
                      {item.description[locale]}
                    </p>
                  </div>

                  <div className="relative mt-6 flex flex-1 flex-col justify-end">
                    <ul className="flex flex-wrap gap-1.5">
                      {item.variants.map((variant) => (
                        <li
                          key={variant.id}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-[11px]",
                            featured
                              ? "border-pop-ink/25 text-pop-ink"
                              : "border-line bg-bg/60 text-ink",
                          )}
                        >
                          {variant.id !== "standard" ? (
                            <span
                              className={
                                featured ? "text-pop-ink/70" : "text-muted"
                              }
                            >
                              {variant.label[locale]} ·{" "}
                            </span>
                          ) : null}
                          <span className="font-semibold">
                            {formatPriceCents(variant.priceCents, locale)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={cn(
                        "mt-5 flex items-center justify-between border-t pt-3 text-xs",
                        featured ? "border-pop-ink/20" : "border-line",
                      )}
                    >
                      <span
                        className={featured ? "text-pop-ink/70" : "text-muted"}
                      >
                        {copy.cardLinkLabel}
                      </span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className={cn(
                          "transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none",
                          featured ? "text-pop-ink" : "text-accent",
                        )}
                      />
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 text-xs text-muted">{copy.priceNote}</p>
      </Container>
    </section>
  );
}
