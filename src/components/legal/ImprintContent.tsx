import type { Locale } from "@/content/types";

import { LegalSection } from "./LegalSection";
import { imprintCopy } from "./copy";

function resolveCopy(locale: Locale) {
  return imprintCopy[locale] ?? imprintCopy.de;
}

export function ImprintContent({ locale }: { locale: Locale }) {
  const copy = resolveCopy(locale);

  return (
    <div className="space-y-12">
      <section aria-labelledby="imprint-provider">
        <h2
          id="imprint-provider"
          className="font-display text-2xl font-bold tracking-[-0.02em] text-ink"
        >
          {copy.fieldsHeading}
        </h2>
        <dl className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface">
          {copy.fields.map((field) => (
            <div
              key={field.label}
              className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-6"
            >
              <dt className="text-sm font-medium text-ink">{field.label}</dt>
              <dd className="text-sm leading-6">
                <span className={field.pending ? "text-coral" : "text-muted"}>
                  {field.value}
                </span>
                {field.note ? (
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    {field.note}
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs leading-5 text-muted">{copy.fieldsNote}</p>
      </section>

      <LegalSection id="imprint-dispute" title={copy.disputeHeading}>
        {copy.disputeBody.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </LegalSection>

      <LegalSection id="imprint-sensitive" title={copy.sensitiveHeading}>
        <p>{copy.sensitiveBody}</p>
      </LegalSection>

      {copy.beforeLaunchItems.length > 0 ? (
        <LegalSection
          id="imprint-before-launch"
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
