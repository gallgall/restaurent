import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileNav } from "@/components/layout/MobileNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";
import { Link } from "@/i18n/navigation";

const links = [
  { href: "/speisekarte", key: "menu" },
  { href: "/ueber-uns", key: "about" },
  { href: "/besuch", key: "visit" },
  { href: "/kontakt", key: "contact" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
      <Container className="flex h-[78px] items-center justify-between gap-3">
        <Link href="/" className="min-w-0 leading-none" aria-label="3S Sushi – Startseite">
          <span className="block font-display text-[21px] font-bold tracking-[-0.03em]">
            3S Sushi
          </span>
          <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">
            Leipzig · Neulindenau
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm lg:flex" aria-label="Hauptnavigation">
          {links.map((link) => (
            <Link key={link.key} href={link.href} className="text-muted transition-colors hover:text-ink">
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={toTelHref(siteConfig.phones[0])}
            className="hidden items-center gap-2 text-xs font-medium text-muted hover:text-ink xl:inline-flex"
          >
            <Phone size={14} aria-hidden="true" />
            {siteConfig.phones[0]}
          </a>
          <LocaleSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Link
            href={{ pathname: "/besuch", hash: "reservieren" }}
            className={buttonClass({ size: "sm", className: "hidden sm:inline-flex" })}
          >
            {t("reserve")}
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
