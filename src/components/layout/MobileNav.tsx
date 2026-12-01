"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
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
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const trigger = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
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
        {open ? (
          <X size={19} aria-hidden="true" />
        ) : (
          <Menu size={19} aria-hidden="true" />
        )}
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              id="mobile-nav"
              className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg px-5 py-5 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <Link
                  href="/"
                  className="flex items-center gap-3 font-display text-xl font-bold tracking-tight"
                  onClick={() => setOpen(false)}
                >
                  <Image
                    src="/logo.png"
                    alt=""
                    width={512}
                    height={512}
                    sizes="40px"
                    className="size-10 rounded-xl bg-white ring-1 ring-black/10"
                  />
                  3S Sushi
                </Link>
                <button
                  ref={closeButton}
                  type="button"
                  className="inline-grid size-10 place-items-center rounded-full border border-line"
                  aria-label={c("closeMenu")}
                  onClick={() => setOpen(false)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label={t("menu")} className="mt-6 flex flex-col">
                {links.map((link, index) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-line py-4 font-display text-3xl font-semibold tracking-[-0.03em]"
                  >
                    {t(link.key)}
                    <span className="text-xs font-medium tracking-[0.12em] text-muted">
                      0{index + 1}
                    </span>
                  </Link>
                ))}
              </nav>

              <LocaleSwitcher className="mt-6" />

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
                <p className="pt-2 text-sm leading-6 text-muted">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.postalCode} {siteConfig.address.city}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
