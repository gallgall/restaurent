import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

const links = [
  { href: "/speisekarte", key: "menu" },
  { href: "/ueber-uns", key: "about" },
  { href: "/besuch", key: "visit" },
  { href: "/kontakt", key: "contact" },
] as const;

export function SiteFooter() {
  const t = useTranslations("nav");
  const legal = useTranslations("legal");
  const footer = useTranslations("footer");
  const locale = useLocale() as Locale;
  const year = 2026;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`,
  )}`;

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold tracking-[-0.03em]">3S Sushi</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.postalCode} {siteConfig.address.city}
          </p>
          <p className="mt-3 text-sm text-muted">{siteConfig.hoursNote[locale]}</p>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
            {t("menu")}
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {links.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className="text-muted hover:text-ink">
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
            {legal("imprint")}
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <Link href="/impressum" className="text-muted hover:text-ink">
                {legal("imprint")}
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="text-muted hover:text-ink">
                {legal("privacy")}
              </Link>
            </li>
            <li>
              <Link href="/allergene" className="text-muted hover:text-ink">
                {legal("allergens")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
            {t("contact")}
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {siteConfig.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={toTelHref(phone)}
                  className="text-muted hover:text-ink"
                >
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a
                href={directions}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-ink"
              >
                {t("visit")} · Google Maps
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-line py-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {year} 3S Sushi · {footer("rights")}
        </span>
        <span>{footer("placeholder")}</span>
      </Container>
    </footer>
  );
}
