import type { Locale } from "@/content/types";

import { AllergenContent } from "./AllergenContent";
import { LegalPageShell } from "./LegalPageShell";
import { allergenCopy } from "./copy";

export function AllergenPage({
  locale,
  title,
  menuLabel,
}: {
  locale: Locale;
  title: string;
  menuLabel: string;
}) {
  const copy = allergenCopy[locale] ?? allergenCopy.de;

  return (
    <LegalPageShell
      eyebrow={copy.eyebrow}
      title={title}
      lede={copy.lede}
      notice={copy.notice}
      authoritative={copy.authoritative}
      updated={copy.updated}
    >
      <AllergenContent locale={locale} menuLabel={menuLabel} />
    </LegalPageShell>
  );
}
