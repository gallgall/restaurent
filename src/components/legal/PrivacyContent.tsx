import type { Locale } from "@/content/types";

import { LegalSection } from "./LegalSection";
import { privacyCopy } from "./copy";

export function PrivacyContent({ locale }: { locale: Locale }) {
  const copy = privacyCopy[locale] ?? privacyCopy.de;

  return (
    <div className="space-y-12">
      <section aria-labelledby="privacy-processing">
        <h2
          id="privacy-processing"
          className="font-display text-2xl font-bold tracking-[-0.02em] text-ink"
        >
          {copy.sectionsHeading}
        </h2>
        <ol className="mt-6 space-y-8">
          {copy.sections.map((section, index) => (
            <li
              key={section.heading}
              className="border-t border-line pt-6 first:border-t-0 first:pt-0"
            >
              <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.01em] text-ink sm:text-xl">
                {section.heading}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted sm:text-base">
                {section.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {copy.beforeLaunchItems.length > 0 ? (
        <LegalSection
          id="privacy-before-launch"
          title={copy.beforeLaunchHeading}
        >
          <ul className="grid gap-2">
            {copy.beforeLaunchItems.map((item) => (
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
      ) : null}
    </div>
  );
}
