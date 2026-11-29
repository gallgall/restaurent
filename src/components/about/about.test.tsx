import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import de from "@/messages/de.json";
import en from "@/messages/en.json";

import { AboutContent, type AboutLabels } from "./AboutContent";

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

const deLabels: AboutLabels = {
  about: "Über uns",
  menu: "Sushi-Karte ansehen",
  reserve: "Reservieren",
  reserveTitle: "Tisch reservieren",
  reserveNote: "Anfrage – wir bestätigen telefonisch oder per E-Mail.",
  call: "Anrufen",
  allergens: "Allergene & Zusatzstoffe",
};

const enLabels: AboutLabels = {
  about: "About",
  menu: "View sushi menu",
  reserve: "Reserve",
  reserveTitle: "Reserve a table",
  reserveNote: "Request – we confirm by phone or email.",
  call: "Call",
  allergens: "Allergens & additives",
};

function renderAbout(locale: "de" | "en" = "de") {
  return render(
    <NextIntlClientProvider locale={locale} messages={locale === "de" ? de : en}>
      <AboutContent locale={locale} labels={locale === "de" ? deLabels : enLabels} />
    </NextIntlClientProvider>,
  );
}

describe("AboutContent", () => {
  it("renders exactly three values", () => {
    renderAbout();

    const values = screen.getAllByRole("heading", { level: 3 });
    expect(values.map((heading) => heading.textContent)).toEqual([
      "Sushi zuerst",
      "Kräuter & Brühen",
      "Viele Varianten",
    ]);
  });

  it("marks the page copy as provisional", () => {
    renderAbout();

    expect(screen.getByText(/Vorläufiger Inhalt/i)).toBeInTheDocument();
  });

  it("does not invent awards, years, family history or reviews", () => {
    const { container } = renderAbout();
    const text = container.textContent ?? "";

    expect(text).not.toMatch(
      /seit \d{4}|ausgezeichnet|preisgekrönt|award|nr\.\s*1|bewertung|rezension|testimonial|familienrezept|familientradition|\d+\s+jahre/i,
    );
  });

  it("uses scene images only, each labelled as a stock image", () => {
    renderAbout();

    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(2);

    for (const image of images) {
      const alt = image.getAttribute("alt") ?? "";
      expect(alt).toMatch(/Symbolbild/);
      expect(alt).not.toMatch(/Sushi|Maki|Nigiri|Phở|Bún/i);
    }
  });

  it("links to the localized menu and reservation page in German", () => {
    renderAbout();

    expect(screen.getByRole("link", { name: /Sushi-Karte ansehen/ })).toHaveAttribute(
      "href",
      "/speisekarte",
    );
    expect(screen.getByRole("link", { name: /Reservieren/ })).toHaveAttribute(
      "href",
      "/besuch#reservieren",
    );
  });

  it("keeps the localized paths in English", () => {
    renderAbout("en");

    expect(screen.getByRole("link", { name: /View sushi menu/ })).toHaveAttribute(
      "href",
      "/en/menu",
    );
    expect(screen.getByRole("link", { name: /Reserve/ })).toHaveAttribute(
      "href",
      "/en/visit#reservieren",
    );
  });
});
