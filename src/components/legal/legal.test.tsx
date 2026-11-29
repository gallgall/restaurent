import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { additiveLegend, allergenLegend } from "@/content";
import { locales, type Locale } from "@/content/types";

import { AllergenPage } from "./AllergenPage";
import { ImprintPage } from "./ImprintPage";
import { PrivacyPage } from "./PrivacyPage";
import { allergenCopy, imprintCopy, privacyCopy } from "./copy";

function renderWithIntl(ui: ReactElement, locale: Locale = "de") {
  return render(
    <NextIntlClientProvider locale={locale} messages={{}}>
      {ui}
    </NextIntlClientProvider>,
  );
}

const expectedCodes = [
  ...allergenLegend.map((entry) => entry.code),
  ...additiveLegend.map((entry) => entry.code),
];

describe("Allergen page", () => {
  it("lists all 14 allergens A–N and additives 1–13", () => {
    renderWithIntl(
      <AllergenPage
        locale="de"
        title="Allergene & Zusatzstoffe"
        menuLabel="Speisekarte"
      />,
    );

    const codes = screen
      .getAllByRole("rowheader")
      .map((node) => node.textContent);
    expect(codes).toHaveLength(27);
    expect(codes).toEqual(expectedCodes);
  });

  it("shows the H/I duplicate note and the sulfite note", () => {
    renderWithIntl(
      <AllergenPage
        locale="de"
        title="Allergene & Zusatzstoffe"
        menuLabel="Speisekarte"
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Hinweis zu H und I" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Schalenfrüchte/).length).toBeGreaterThan(1);
    expect(
      screen.getByRole("heading", { name: "Hinweis zu Sulfiten (12)" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Sulfite[\s\S]*14 kennzeichnungspflichtigen Allergenen/),
    ).toBeInTheDocument();
  });

  it("explains the on-request fallback and links back to the menu", () => {
    renderWithIntl(
      <AllergenPage
        locale="de"
        title="Allergene & Zusatzstoffe"
        menuLabel="Speisekarte"
      />,
    );

    expect(
      screen.getByRole("heading", { name: /Allergene auf Anfrage/ }),
    ).toBeInTheDocument();
    const menuLink = screen.getByRole("link", { name: "Speisekarte" });
    expect(menuLink).toHaveAttribute("href", "/speisekarte");
  });

  it("is localized in English and Vietnamese", () => {
    const { unmount } = renderWithIntl(
      <AllergenPage
        locale="en"
        title="Allergens & additives"
        menuLabel="Menu"
      />,
      "en",
    );
    expect(
      screen.getByRole("heading", { name: "Allergens (A–N)" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Provisional status")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Menu" })).toHaveAttribute(
      "href",
      "/en/menu",
    );
    unmount();

    renderWithIntl(
      <AllergenPage
        locale="vi"
        title="Allergen & phụ gia"
        menuLabel="Thực đơn"
      />,
      "vi",
    );
    expect(
      screen.getByRole("heading", { name: "Allergen (A–N)" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Tình trạng tạm thời")).toBeInTheDocument();
  });
});

describe("Impressum and Datenschutz placeholders", () => {
  it("marks the Impressum as a placeholder and publishes no email or account data", () => {
    const { container } = renderWithIntl(
      <ImprintPage locale="de" title="Impressum" />,
    );

    expect(
      screen.getByText("Platzhalter – vor Launch ersetzen"),
    ).toBeInTheDocument();
    expect(screen.getByText("Anbieterkennzeichnung")).toBeInTheDocument();
    expect(screen.getByText("Keine sensiblen Daten")).toBeInTheDocument();
    expect(container.textContent).not.toContain("@");
    expect(container.textContent).not.toMatch(/\bDE\d{9}\b/);
    expect(container.textContent).not.toMatch(/\b[A-Z]{2}\d{2}[A-Z0-9]{10,}\b/);
  });

  it("marks the Datenschutz page as a placeholder and lists the planned processing", () => {
    renderWithIntl(<PrivacyPage locale="de" title="Datenschutz" />);

    expect(
      screen.getByText("Platzhalter – vor Launch ersetzen"),
    ).toBeInTheDocument();
    expect(screen.getByText("Verarbeitungen im Überblick")).toBeInTheDocument();
    expect(screen.getByText(/DigitalOcean, LLC/)).toBeInTheDocument();
    expect(screen.getByText(/Cloudflare, Inc./)).toBeInTheDocument();
    expect(screen.getByText(/Resend Inc./)).toBeInTheDocument();
    expect(screen.getByText(/OpenStreetMap Foundation/)).toBeInTheDocument();
  });

  it("translates the placeholder notice and shows the German-authoritative note", () => {
    renderWithIntl(<PrivacyPage locale="en" title="Privacy" />, "en");

    expect(
      screen.getByText("Placeholder – replace before launch"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/The German version is legally authoritative/),
    ).toBeInTheDocument();
  });

  it("provides complete copy in all three locales", () => {
    for (const locale of locales) {
      expect(imprintCopy[locale].fields.length).toBeGreaterThanOrEqual(8);
      expect(imprintCopy[locale].notice.title).toBeTruthy();
      expect(privacyCopy[locale].sections.length).toBeGreaterThanOrEqual(11);
      expect(privacyCopy[locale].beforeLaunchItems.length).toBeGreaterThan(0);
      expect(allergenCopy[locale].howToReadItems.length).toBeGreaterThan(0);
      expect(allergenCopy[locale].hiBody).toBeTruthy();
      expect(allergenCopy[locale].sulfiteBody).toBeTruthy();
    }
  });
});
