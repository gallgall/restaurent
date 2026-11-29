import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { sushiCategories, sushiMenu } from "@/content/menu/sushi";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { formatPriceCents } from "@/lib/format";

import { homeCopy, type SignatureId } from "./copy";

const signatureIds = [
  "S13",
  "S8",
  "Sp1",
  "U4",
] as const satisfies readonly SignatureId[];

const signatureMedia: Record<SignatureId, string> = {
  S13: "/images/signature-deluxe.jpg",
  S8: "/images/signature-philadelphia.jpg",
  Sp1: "/images/signature-3s-rolls.jpg",
  U4: "/images/signature-ebi-tempura.jpg",
};

function findSignature(id: SignatureId) {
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
            const id = signatureIds[index];
            const imageSrc = signatureMedia[id];
            const imageAlt = copy.imageAlts[id];

            return (
              <li
                key={item.id}
                className="reveal min-w-0"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <Link
                  href="/speisekarte"
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[18px] border bg-surface transition-all duration-300 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                    featured
                      ? "border-pop shadow-[0_30px_70px_-34px_rgba(217,255,107,0.45)]"
                      : "border-line hover:border-accent hover:shadow-[0_30px_70px_-34px_rgba(0,0,0,0.85)]",
                  )}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2 sm:aspect-[4/5]">
                    <Image
                      src={imageSrc}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-pop px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-pop-ink uppercase">
                      {categoryNames.get(item.categoryId) ?? "Sushi"}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/55 px-2 py-1 text-[9px] font-semibold tracking-[0.08em] text-[#f6f2e7] uppercase backdrop-blur">
                      {copy.imageBadge}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 font-display text-5xl font-semibold tracking-[-0.06em] text-[#f6f2e7]/60"
                    >
                      0{index + 1}
                    </span>
                    {featured ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 left-3 rounded-full bg-pop px-2 py-1 text-[9px] font-bold tracking-[0.1em] text-pop-ink uppercase"
                      >
                        Signature
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">
                      {item.name[locale]}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
                      {item.description[locale]}
                    </p>

                    <div className="mt-5 flex flex-1 flex-col justify-end">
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

                      <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-xs">
                        <span className="text-muted">{copy.cardLinkLabel}</span>
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 text-xs text-muted">{copy.priceNote}</p>
        <p className="mt-2 text-xs text-muted">{copy.imageNote}</p>
      </Container>
    </section>
  );
}
