"use client";

import type { Locale, MenuVariant } from "@/content/types";
import { formatPriceCents } from "@/lib/format";

const copy: Record<Locale, { label: string }> = {
  de: { label: "Variante" },
  en: { label: "Variant" },
  vi: { label: "Biến thể" },
};

/**
 * Variant selector for multi-variant dishes. Single-option items must not render
 * this component (the UI never shows a selector with one choice).
 */
export function VariantSelector({
  itemId,
  variants,
  value,
  onChange,
  locale,
}: {
  itemId: string;
  variants: MenuVariant[];
  value: string;
  onChange: (variantId: string) => void;
  locale: Locale;
}) {
  if (variants.length <= 1) {
    return null;
  }

  const selectId = `variant-${itemId}`;

  return (
    <div className="flex w-full items-center justify-between gap-2 sm:justify-end">
      <label
        htmlFor={selectId}
        className="shrink-0 text-[10px] font-semibold tracking-[0.12em] text-muted uppercase"
      >
        {copy[locale].label}
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 max-w-[13rem] min-w-0 rounded-[8px] border border-line bg-bg px-3 text-xs font-medium text-ink transition-colors hover:border-accent focus:border-accent"
      >
        {variants.map((variant) => (
          <option key={variant.id} value={variant.id}>
            {variant.label[locale]} –{" "}
            {formatPriceCents(variant.priceCents, locale)}
          </option>
        ))}
      </select>
    </div>
  );
}
