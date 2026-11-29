import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { formatPriceCents } from "@/lib/format";
import de from "@/messages/de.json";
import en from "@/messages/en.json";
import viMessages from "@/messages/vi.json";

import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { SignatureDishes } from "./SignatureDishes";
import { StorySection } from "./StorySection";
import { UspStrip } from "./UspStrip";
import { VisitTeaser } from "./VisitTeaser";
import { homeCopy } from "./copy";

vi.mock("@/i18n/navigation", async () => {
  const { useLocale } = await import("next-intl");

  const paths: Record<string, Record<string, string>> = {
    "/": { de: "/", en: "/", vi: "/" },
    "/speisekarte": { de: "/speisekarte", en: "/menu", vi: "/thuc-don" },
    "/besuch": { de: "/besuch", en: "/visit", vi: "/ghe-tham" },
    "/ueber-uns": { de: "/ueber-uns", en: "/about", vi: "/ve-chung-toi" },
  };

  function MockLink({
    href,
    children,
    ...rest
  }: Omit<import("react").ComponentProps<"a">, "href"> & {
    href: string | { pathname: string; hash?: string };
  }) {
    const locale = useLocale();
    const pathname = typeof href === "string" ? href : href.pathname;
    const hash =
      typeof href === "string" ? "" : href.hash ? `#${href.hash}` : "";
    const mapped = paths[pathname]?.[locale] ?? pathname;
    const prefix = locale === "de" ? "" : `/${locale}`;
    const path = mapped === "/" ? prefix || "/" : `${prefix}${mapped}`;

    return (
      <a href={`${path}${hash}`} {...rest}>
        {children}
      </a>
    );
  }

  return { Link: MockLink };
});

const messages = { de, en, vi: viMessages } as const;

function renderWithLocale(ui: ReactNode, locale: keyof typeof messages = "de") {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      {ui}
    </NextIntlClientProvider>,
  );
}

function HomeSections() {
  return (
    <>
      <Hero />
      <UspStrip />
      <SignatureDishes />
      <StorySection />
      <Gallery />
      <VisitTeaser />
    </>
  );
}

describe("home page", () => {
  it("leads with the sushi-first headline and localized menu/reservation CTAs", () => {
    renderWithLocale(<Hero />);

    expect(
      screen.getByRole("heading", { level: 1, name: de.home.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: de.home.ctaMenu })).toHaveAttribute(
      "href",
      "/speisekarte",
    );
    expect(
      screen.getByRole("link", { name: de.home.ctaReserve }),
    ).toHaveAttribute("href", "/besuch#reservieren");
    expect(screen.getAllByText(/Lützner Str\. 133/).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/Jetzt geöffnet|Geschlossen|12:00–22:00/),
    ).toBeInTheDocument();
  });

  it("localizes hero links for English", () => {
    renderWithLocale(<Hero />, "en");

    expect(screen.getByRole("link", { name: en.home.ctaMenu })).toHaveAttribute(
      "href",
      "/en/menu",
    );
    expect(
      screen.getByRole("link", { name: en.home.ctaReserve }),
    ).toHaveAttribute("href", "/en/visit#reservieren");
  });

  it("shows the four confirmed sushi signatures with prices and menu links", () => {
    renderWithLocale(<SignatureDishes />);

    for (const name of [
      "Deluxe Menü 3S",
      "Philadelphia Menü",
      "3S Rolls",
      "Ebi Tempura I-O",
    ]) {
      expect(
        screen.getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument();
    }

    const signatures = [
      ["Deluxe Menü 3S", 4500],
      ["Philadelphia Menü", 1790],
      ["3S Rolls", 650],
      ["Ebi Tempura I-O", 890],
    ] as const;

    for (const [name, cents] of signatures) {
      const heading = screen.getByRole("heading", { level: 3, name });
      const card = heading.closest("a");
      expect(card).not.toBeNull();
      expect(card).toHaveTextContent(
        formatPriceCents(cents, "de").replace(/\s*€/, ""),
      );
    }

    const threeSRolls = screen
      .getByRole("heading", { level: 3, name: "3S Rolls" })
      .closest("a");
    expect(threeSRolls).toHaveTextContent(
      formatPriceCents(750, "de").replace(/\s*€/, ""),
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(5);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/speisekarte");
    }

    // Stock photos are allowed only when visibly labelled as Symbolbild.
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(4);
    for (const image of images) {
      expect(image.getAttribute("alt")).toMatch(/^Symbolbild:/);
    }
    expect(
      screen.getAllByText(homeCopy.de.signature.imageBadge),
    ).toHaveLength(4);
    expect(
      screen.getByText(homeCopy.de.signature.imageNote),
    ).toBeInTheDocument();
  });

  it("shows only clearly labelled placeholder imagery in the story and gallery", () => {
    renderWithLocale(
      <>
        <StorySection />
        <Gallery />
      </>,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: homeCopy.de.story.heading,
      }),
    ).toBeInTheDocument();

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(7);
    for (const image of images) {
      expect(image.getAttribute("alt")).toMatch(/^Symbolbild/);
    }
    expect(screen.getByText(homeCopy.de.gallery.note)).toBeInTheDocument();
  });

  it("renders address, provisional hours, both phones, and the reservation CTA", () => {
    renderWithLocale(<VisitTeaser />);

    expect(
      screen.getByRole("heading", { level: 2, name: de.visit.title }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Lützner Str\. 133/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Täglich 12:00–22:00/).length).toBeGreaterThan(0);

    for (const phone of ["0341 24706728", "0341 24841334"]) {
      const phoneLinks = screen.getAllByRole("link", { name: phone });
      expect(phoneLinks.length).toBeGreaterThan(0);
      for (const link of phoneLinks) {
        expect(link).toHaveAttribute(
          "href",
          `tel:+49${phone.replace(/\D/g, "").replace(/^0/, "")}`,
        );
      }
    }

    expect(
      screen.getByRole("link", { name: homeCopy.de.visit.reserveCta }),
    ).toHaveAttribute("href", "/besuch#reservieren");
  });

  it("contains no fake reviews or awards and never nests a main landmark", () => {
    const { container } = renderWithLocale(<HomeSections />);

    expect(
      screen.queryByText(
        /Bewertung|Review|Testimonial|Auszeichnung|Award|Sterne/i,
      ),
    ).not.toBeInTheDocument();
    expect(container.querySelector("main")).toBeNull();
  });
});
