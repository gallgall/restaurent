import type { Locale } from "@/content/types";

import { LegalPageShell } from "./LegalPageShell";
import { PrivacyContent } from "./PrivacyContent";
import { privacyCopy } from "./copy";

export function PrivacyPage({
  locale,
  title,
}: {
  locale: Locale;
  title: string;
}) {
  const copy = privacyCopy[locale] ?? privacyCopy.de;

  return (
    <LegalPageShell
      eyebrow={copy.eyebrow}
      title={title}
      lede={copy.lede}
      notice={copy.notice}
      authoritative={copy.authoritative}
      updated={copy.updated}
    >
      <PrivacyContent locale={locale} />
    </LegalPageShell>
  );
}
