import { ArrowLeft } from "lucide-react";

import { buttonClass } from "@/components/ui/Button";
import { additiveLegend, allergenLegend, siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";
import type { Locale } from "@/content/types";

import { LegalSection } from "./LegalSection";
import { NoticeCard } from "./NoticeCard";
import { allergenCopy } from "./copy";
import { menuHref } from "./paths";

function LegendTable({
  locale,
  caption,
  codeColumn,
  meaningColumn,
  rows,
}: {
  locale: Locale;
  caption: string;
  codeColumn: string;
  meaningColumn: string;
  rows: typeof allergenLegend;
}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-surface-2">
            <th
              scope="col"
              className="w-20 px-4 py-3 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase sm:px-5"
            >
              {codeColumn}
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase sm:px-5"
            >
              {meaningColumn}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((entry) => (
            <tr key={entry.code} className="align-top">
              <th
                scope="row"
                className="px-4 py-3 font-display text-base font-bold text-accent sm:px-5"
              >
                {entry.code}
              </th>
              <td className="px-4 py-3 leading-6 text-ink sm:px-5">
                {entry.label[locale]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AllergenContent({
  locale,
  menuLabel,
}: {
  locale: Locale;
  menuLabel: string;
}) {
  const copy = allergenCopy[locale] ?? allergenCopy.de;

  return (
    <div className="space-y-12">
      <section aria-labelledby="allergen-intro">
        <h2
          id="allergen-intro"
          className="font-display text-2xl font-bold tracking-[-0.02em] text-ink"
        >
          {copy.allergensHeading}
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-7 text-muted sm:text-base">
          {copy.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{copy.allergensIntro}</p>
        </div>
        <LegendTable
          locale={locale}
          caption={copy.allergenCaption}
          codeColumn={copy.codeColumn}
          meaningColumn={copy.meaningColumn}
          rows={allergenLegend}
        />
      </section>

      <section aria-labelledby="allergen-additives">
        <h2
          id="allergen-additives"
          className="font-display text-2xl font-bold tracking-[-0.02em] text-ink"
        >
          {copy.additivesHeading}
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          {copy.additivesIntro}
        </p>
        <LegendTable
          locale={locale}
          caption={copy.additiveCaption}
          codeColumn={copy.codeColumn}
          meaningColumn={copy.meaningColumn}
          rows={additiveLegend}
        />
      </section>

      <div className="grid gap-4">
        <NoticeCard title={copy.hiHeading}>{copy.hiBody}</NoticeCard>
        <NoticeCard title={copy.sulfiteHeading}>{copy.sulfiteBody}</NoticeCard>
        <NoticeCard title={copy.onRequestHeading}>
          {copy.onRequestBody}
        </NoticeCard>
      </div>

      <LegalSection id="allergen-how-to-read" title={copy.howToReadHeading}>
        <ul className="grid gap-2">
          {copy.howToReadItems.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-3 size-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </LegalSection>

      <LegalSection id="allergen-cross-contamination" title={copy.crossHeading}>
        <p>{copy.crossBody}</p>
      </LegalSection>

      <LegalSection id="allergen-contact" title={copy.contactHeading}>
        <p>{copy.contactBody}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {siteConfig.phones.map((phone) => (
            <li key={phone}>
              <a
                href={toTelHref(phone)}
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
              >
                {phone}
              </a>
            </li>
          ))}
        </ul>
      </LegalSection>

      <div className="border-t border-line pt-8">
        <a
          href={menuHref(locale)}
          className={buttonClass({ variant: "secondary" })}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {menuLabel}
        </a>
      </div>
    </div>
  );
}
