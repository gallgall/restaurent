"use client";

import { Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { buttonClass } from "@/components/ui/Button";
import { siteConfig } from "@/content";
import { toTelHref } from "@/lib/phone";
import { Link } from "@/i18n/navigation";

const links = [
  { href: "/speisekarte", key: "menu" },
  { href: "/ueber-uns", key: "about" },
  { href: "/besuch", key: "visit" },
  { href: "/kontakt", key: "contact" },
] as const;

export function MobileNav() {
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="inline-grid size-10 place-items-center rounded-full border border-line text-ink lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? c("closeMenu") : c("openMenu")}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-50 flex flex-col bg-bg px-5 py-5 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-line pb-4">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight"
              onClick={() => setOpen(false)}
            >
              3S Sushi
            </Link>
            <button
              type="button"
              className="inline-grid size-10 place-items-center rounded-full border border-line"
              aria-label={c("closeMenu")}
              onClick={() => setOpen(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t("menu")} className="mt-6 flex flex-col">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-display text-3xl font-semibold tracking-[-0.03em]"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="mt-auto grid gap-3 pt-8">
            <Link
              href={{ pathname: "/besuch", hash: "reservieren" }}
              onClick={() => setOpen(false)}
              className={buttonClass({ size: "lg" })}
            >
              {t("reserve")}
            </Link>
            <a
              href={toTelHref(siteConfig.phones[0])}
              className={buttonClass({ variant: "outline", size: "lg" })}
            >
              <Phone size={17} aria-hidden="true" />
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
