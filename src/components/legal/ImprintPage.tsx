import type { Locale } from "@/content/types";

import { ImprintContent } from "./ImprintContent";
import { LegalPageShell } from "./LegalPageShell";
import { imprintCopy } from "./copy";

export function ImprintPage({
  locale,
  title,
}: {
  locale: Locale;
  title: string;
}) {
  const copy = imprintCopy[locale] ?? imprintCopy.de;

  return (
    <LegalPageShell
      eyebrow={copy.eyebrow}
      title={title}
      lede={copy.lede}
      notice={copy.notice}
      authoritative={copy.authoritative}
      updated={copy.updated}
    >
      <ImprintContent locale={locale} />
    </LegalPageShell>
  );
}
