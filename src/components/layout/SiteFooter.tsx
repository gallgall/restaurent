import Image from "next/image";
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
  const visit = useTranslations("visit");
  const legal = useTranslations("legal");
  const footer = useTranslations("footer");
  const locale = useLocale() as Locale;
  const year = 2026;

  return (
    <footer className="border-t border-line bg-surface pb-24 md:pb-0">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/logo.png"
            alt="3S Sushi"
            width={512}
            height={512}
            sizes="64px"
            className="size-16 rounded-xl bg-white ring-1 ring-black/10"
          />
          <p className="mt-4 text-sm leading-7 text-muted">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.postalCode} {siteConfig.address.city}
            <br />
            {siteConfig.phones.map((phone, index) => (
              <span key={phone}>
                {index > 0 ? " · " : null}
                <a
                  href={toTelHref(phone)}
                  className="transition-colors hover:text-accent"
                >
                  {phone}
                </a>
              </span>
            ))}
          </p>
        </div>

        <div>
          <h2 className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase">
            {visit("hours")}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            {siteConfig.hoursNote[locale]}
          </p>
        </div>

        <div>
          <h2 className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase">
            {footer("navigation")}
          </h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {links.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="text-muted transition-colors hover:text-accent"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase">
            {footer("legal")}
          </h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            <li>
              <Link
                href="/impressum"
                className="text-muted transition-colors hover:text-accent"
              >
                {legal("imprint")}
              </Link>
            </li>
            <li>
              <Link
                href="/datenschutz"
                className="text-muted transition-colors hover:text-accent"
              >
                {legal("privacy")}
              </Link>
            </li>
            <li>
              <Link
                href="/allergene"
                className="text-muted transition-colors hover:text-accent"
              >
                {legal("allergens")}
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-line py-5 text-[0.7rem] leading-6 text-muted sm:flex-row sm:items-start sm:justify-between">
        <span>
          © {year} 3S Sushi · {footer("rights")}
        </span>
        <span className="max-w-[62ch]">{footer("placeholder")}</span>
      </Container>
    </footer>
  );
}
