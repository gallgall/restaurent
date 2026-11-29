"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef, type KeyboardEvent } from "react";

import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";

export type MenuTab = "sushi" | "kitchen";

const tabOrder: MenuTab[] = ["sushi", "kitchen"];

const copy: Record<Locale, { label: string }> = {
  de: { label: "Menübereiche" },
  en: { label: "Menu sections" },
  vi: { label: "Khu vực thực đơn" },
};

/** Sushi-first tabs with roving focus and arrow-key support. */
export function MenuTabs({
  value,
  onChange,
}: {
  value: MenuTab;
  onChange: (tab: MenuTab) => void;
}) {
  const t = useTranslations("menu");
  const locale = useLocale() as Locale;
  const buttonRefs = useRef<Record<MenuTab, HTMLButtonElement | null>>({
    sushi: null,
    kitchen: null,
  });

  const labels: Record<MenuTab, string> = {
    sushi: t("tabSushi"),
    kitchen: t("tabKitchen"),
  };

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.key !== "ArrowLeft" &&
      event.key !== "ArrowRight" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    event.preventDefault();
    const currentIndex = tabOrder.indexOf(value);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabOrder.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabOrder.length) % tabOrder.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabOrder.length - 1;
    }

    const nextTab = tabOrder[nextIndex];
    onChange(nextTab);
    buttonRefs.current[nextTab]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={copy[locale].label}
      onKeyDown={handleKeyDown}
      className="inline-flex w-full shrink-0 gap-1 rounded-[var(--radius)] border border-line bg-surface p-1 sm:w-auto"
    >
      {tabOrder.map((tab) => {
        const selected = value === tab;

        return (
          <button
            key={tab}
            ref={(element) => {
              buttonRefs.current[tab] = element;
            }}
            type="button"
            role="tab"
            id={`menu-tab-${tab}`}
            aria-selected={selected}
            aria-controls={`menu-panel-${tab}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab)}
            className={cn(
              "flex-1 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-6",
              selected
                ? "bg-accent text-accent-ink"
                : "text-muted hover:text-ink",
            )}
          >
            {labels[tab]}
          </button>
        );
      })}
    </div>
  );
}
