import { ArrowRight, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content";
import { Link } from "@/i18n/navigation";
import { toTelHref } from "@/lib/phone";

/**
 * Full-width lime reservation band from the Night Market prototype. Used at the
 * bottom of home, menu, about and contact pages.
 */
export function ReserveBand({ cta }: { cta?: string }) {
  const t = useTranslations("visit");
  const common = useTranslations("common");
  const phone = siteConfig.phones[0];

  return (
    <section className="relative overflow-hidden bg-pop text-pop-ink">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 -right-10 size-[620px] rounded-full bg-[radial-gradient(circle,rgba(10,15,12,0.08),transparent_66%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[7vw] -bottom-32 size-[280px] rounded-full border border-pop-ink/20"
      />

      <Container className="relative z-10 flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="eyebrow eyebrow--ink">{t("reserveEyebrow")}</p>
          <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.045em]">
            {t("reserveTitle")}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-pop-ink/80">
            {t("reserveBandNote")}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={{ pathname: "/besuch", hash: "reservieren" }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius)] bg-pop-ink px-6 text-sm font-bold text-pop transition-colors hover:bg-[#182219] focus-visible:outline-pop-ink"
          >
            {cta ?? t("reserveCta")}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a
            href={toTelHref(phone)}
            aria-label={`${common("call")}: ${phone}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius)] border border-pop-ink/40 px-5 text-sm font-bold text-pop-ink transition-colors hover:border-pop-ink hover:bg-pop-ink/10 focus-visible:outline-pop-ink"
          >
            <Phone size={16} aria-hidden="true" />
            {phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
