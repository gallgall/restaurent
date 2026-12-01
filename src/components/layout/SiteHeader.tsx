import { Phone } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileLocaleMenu } from "@/components/layout/MobileLocaleMenu";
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
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <Container className="flex h-[78px] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-3 leading-none"
        >
          <Image
            src="/logo.png"
            alt=""
            width={512}
            height={512}
            priority
            sizes="40px"
            className="size-10 shrink-0 rounded-xl bg-white ring-1 ring-black/10"
          />
          <span className="block min-w-0">
            <span className="block font-display text-[1.35rem] font-semibold tracking-[-0.04em]">
              3S Sushi
            </span>
            <span className="mt-1 hidden text-[0.53rem] font-medium tracking-[0.16em] text-muted uppercase min-[380px]:block">
              Leipzig · Neulindenau
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Hauptnavigation"
        >
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="nav-link text-[0.84rem] font-medium text-ink"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={toTelHref(siteConfig.phones[0])}
            className="hidden items-center gap-2 text-[0.84rem] font-medium text-ink transition-colors hover:text-accent xl:inline-flex"
          >
            <Phone size={15} aria-hidden="true" className="text-accent" />
            {siteConfig.phones[0]}
          </a>
          <MobileLocaleMenu />
          <LocaleSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Link
            href={{ pathname: "/besuch", hash: "reservieren" }}
            className={buttonClass({
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            {t("reserve")}
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
