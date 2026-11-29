import { ChefHat, MapPin, Store, UtensilsCrossed } from "lucide-react";
import { useLocale } from "next-intl";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/content";
import type { Locale } from "@/content/types";

import { homeCopy } from "./copy";

const icons = [ChefHat, UtensilsCrossed, Store] as const;

export function UspStrip() {
  const locale = useLocale() as Locale;
  const copy = homeCopy[locale].usp;

  return (
    <Section
      ariaLabelledby="home-usp-title"
      className="border-b border-line bg-surface py-8 sm:py-10"
    >
      <Container>
        <h2 id="home-usp-title" className="sr-only">
          {copy.heading}
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
          {copy.items.map((item, index) => {
            const Icon = icons[index] ?? ChefHat;
            return (
              <li key={item.title} className="flex min-w-0 items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-bg text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold sm:text-base">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                    {item.body}
                  </p>
                </div>
              </li>
            );
          })}
          <li className="flex min-w-0 items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-bg text-accent">
              <MapPin size={18} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold sm:text-base">
                {siteConfig.address.street}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                {siteConfig.address.postalCode} {siteConfig.address.city} ·
                Neulindenau
              </p>
            </div>
          </li>
        </ul>
      </Container>
    </Section>
  );
}
