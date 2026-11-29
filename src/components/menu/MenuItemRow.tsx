"use client";

import { useLocale } from "next-intl";
import { useState } from "react";

import type { Locale, MenuItem } from "@/content/types";
import { formatPriceCents } from "@/lib/format";

import { AllergenCodes } from "./AllergenCodes";
import { VariantSelector } from "./VariantSelector";

const standardVariantLabels = new Set(["Standard", "Tiêu chuẩn"]);

/**
 * A single menu row. Allergens follow the confirmed rule: item-level codes win;
 * otherwise the selected variant's codes are shown; only when both are empty the
 * "Allergene auf Anfrage" fallback is rendered. Nothing is ever inferred.
 */
export function MenuItemRow({ item }: { item: MenuItem }) {
  const locale = useLocale() as Locale;
  const [selectedVariantId, setSelectedVariantId] = useState(
    item.variants[0].id,
  );

  const selectedVariant =
    item.variants.find((variant) => variant.id === selectedVariantId) ??
    item.variants[0];
  const hasVariantSelector = item.variants.length > 1;
  const allergens =
    item.allergens && item.allergens.length > 0
      ? item.allergens
      : (selectedVariant.allergens ?? []);

  const singleVariantLabel =
    !hasVariantSelector &&
    !standardVariantLabels.has(selectedVariant.label[locale])
      ? selectedVariant.label[locale]
      : null;

  const headingId = `menu-item-${item.id}-name`;

  return (
    <article
      aria-labelledby={headingId}
      className="grid gap-4 px-4 py-5 transition-colors hover:bg-surface-2/40 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8 sm:px-6"
    >
      <div className="min-w-0">
        <div className="flex items-baseline gap-3">
          <span
            aria-hidden="true"
            className="shrink-0 text-[11px] font-semibold tabular-nums text-muted"
          >
            {item.id}
          </span>
          <div className="min-w-0">
            <h3
              id={headingId}
              className="font-display text-lg font-semibold leading-snug text-ink"
            >
              {item.name[locale]}
            </h3>
            <p className="mt-1 text-sm leading-6 text-muted">
              {item.description[locale]}
            </p>
          </div>
        </div>

        <div className="mt-3 pl-6 sm:pl-7">
          <AllergenCodes codes={allergens} />
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:w-[15.5rem] sm:items-end">
        <div className="flex w-full items-center justify-between gap-3 sm:justify-end">
          {singleVariantLabel ? (
            <span className="text-[11px] text-muted">
              {singleVariantLabel}
            </span>
          ) : null}
          <p className="font-display text-base font-semibold tabular-nums text-accent">
            {formatPriceCents(selectedVariant.priceCents, locale)}
          </p>
        </div>

        {hasVariantSelector ? (
          <VariantSelector
            itemId={item.id}
            variants={item.variants}
            value={selectedVariant.id}
            onChange={setSelectedVariantId}
            locale={locale}
          />
        ) : null}
      </div>
    </article>
  );
}
