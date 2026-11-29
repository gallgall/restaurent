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
      className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-3 py-5 transition-colors hover:bg-surface-2/30 sm:grid-cols-[2.5rem_minmax(0,1fr)_15rem] sm:items-start sm:gap-x-4"
    >
      <span
        aria-hidden="true"
        className="pt-1.5 text-[0.72rem] font-medium tabular-nums text-muted"
      >
        {item.id}
      </span>

      <div className="min-w-0">
        <h3
          id={headingId}
          className="font-display text-lg leading-snug font-semibold text-ink"
        >
          {item.name[locale]}
        </h3>
        <p className="mt-1 max-w-[68ch] text-sm leading-6 text-muted">
          {item.description[locale]}
        </p>
        <div className="mt-2">
          <AllergenCodes codes={allergens} />
        </div>
      </div>

      <div className="col-start-2 flex flex-wrap items-center justify-between gap-2 sm:col-start-3 sm:w-[15rem] sm:flex-col sm:items-end">
        <div className="flex items-baseline gap-2">
          {singleVariantLabel ? (
            <span className="text-[11px] text-muted">
              {singleVariantLabel}
            </span>
          ) : null}
          <p className="font-display text-lg font-semibold tabular-nums text-accent">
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
