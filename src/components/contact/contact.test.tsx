import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import de from "@/messages/de.json";
import en from "@/messages/en.json";

import { ContactContent, type ContactLabels } from "./ContactContent";

// next-intl's navigation entry imports "next/navigation" without a file
// extension, which Vitest's ESM resolver cannot resolve (Next 16). Replace
// only the app's navigation wrapper with a locale-aware anchor so the real
// routing table is still exercised by the assertions.
vi.mock("@/i18n/navigation", async () => {
  const [{ useLocale }, { routing }] = await Promise.all([
    import("next-intl"),
    import("@/i18n/routing"),
  ]);

  return {
    Link: function MockLink({
      href,
      children,
      className,
    }: {
      href: string | { pathname: string; hash?: string };
      children?: ReactNode;
      className?: string;
    }) {
      const locale = useLocale();
      const pathname = typeof href === "string" ? href : href.pathname;
      const hash = typeof href === "object" && href.hash ? `#${href.hash}` : "";
      const pathnames = routing.pathnames as Record<
        string,
        string | Record<string, string>
      >;
      const mapping = pathnames[pathname] ?? pathname;
      const localized =
        typeof mapping === "string" ? mapping : (mapping[locale] ?? pathname);
      const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;

      return (
        <a href={`${prefix}${localized}${hash}`} className={className}>
          {children}
        </a>
      );
    },
  };
});

const deLabels: ContactLabels = {
  contact: "Kontakt",
  visit: "Besuch",
  address: "Adresse",
  hours: "Öffnungszeiten",
  phone: "Telefon",
  directions: "Route planen",
  call: "Anrufen",
  reserve: "Reservieren",
  reserveTitle: "Tisch reservieren",
  reserveNote: "Anfrage – wir bestätigen telefonisch oder per E-Mail.",
};

const enLabels: ContactLabels = {
  contact: "Contact",
  visit: "Visit",
  address: "Address",
  hours: "Opening hours",
  phone: "Phone",
  directions: "Get directions",
  call: "Call",
  reserve: "Reserve",
  reserveTitle: "Reserve a table",
  reserveNote: "Request – we confirm by phone or email.",
};

function renderContact(locale: "de" | "en" = "de") {
  return render(
    <NextIntlClientProvider locale={locale} messages={locale === "de" ? de : en}>
      <ContactContent locale={locale} labels={locale === "de" ? deLabels : enLabels} />
    </NextIntlClientProvider>,
  );
}

describe("ContactContent", () => {
  it("renders both phone numbers as click-to-call links", () => {
    renderContact();

    const primary = screen.getAllByRole("link", { name: /0341 24706728/ })[0];
    const secondary = screen.getAllByRole("link", { name: /0341 24841334/ })[0];

    expect(primary).toHaveAttribute("href", "tel:+4934124706728");
    expect(secondary).toHaveAttribute("href", "tel:+4934124841334");
  });

  it("renders the address and opening hours", () => {
    const { container } = renderContact();
    const text = container.textContent ?? "";

    expect(text).toContain("Lützner Str. 133");
    expect(text).toContain("04179 Leipzig");
    expect(text).toContain("11:00–21:00");
    expect(screen.getByText(/Feiertage können abweichen/i)).toBeInTheDocument();
  });

  it("renders a directions CTA that opens Google Maps", () => {
    renderContact();

    const directions = screen.getAllByRole("link", { name: /Route planen/ });
    expect(directions.length).toBeGreaterThan(0);
    expect(directions[0]).toHaveAttribute(
      "href",
      expect.stringContaining("google.com/maps"),
    );
  });

  it("renders a reservation CTA pointing at the visit form", () => {
    renderContact();

    const reserve = screen.getAllByRole("link", { name: /Reservieren/ })[0];
    expect(reserve).toHaveAttribute("href", "/besuch#reservieren");
  });

  it("shows the business email address", () => {
    renderContact();

    const email = screen.getByRole("link", { name: "info@3ssushi.de" });
    expect(email).toHaveAttribute("href", "mailto:info@3ssushi.de");
    expect(
      screen.queryByText(/E-Mail-Adresse folgt in Kürze/i),
    ).toBeNull();
  });

  it("does not render a general contact form", () => {
    const { container } = renderContact();

    expect(container.querySelector("form")).toBeNull();
  });

  it("keeps localized paths in English", () => {
    renderContact("en");

    const directions = screen.getAllByRole("link", { name: /Get directions/ })[0];
    expect(directions).toHaveAttribute(
      "href",
      expect.stringContaining("google.com/maps"),
    );

    const reserve = screen.getAllByRole("link", { name: /Reserve/ })[0];
    expect(reserve).toHaveAttribute("href", "/en/visit#reservieren");
  });
});
