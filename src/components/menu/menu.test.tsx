import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";

import { mainCategories, mainMenu, sushiCategories, sushiMenu } from "@/content";
import de from "@/messages/de.json";
import en from "@/messages/en.json";

import { categoryEmojis, menuSectionsCopy } from "./copy";
import { MenuExplorer } from "./MenuExplorer";
import { normalizeMenuText } from "./search";

function renderMenu(locale: "de" | "en" = "de") {
  render(
    <NextIntlClientProvider locale={locale} messages={locale === "de" ? de : en}>
      <MenuExplorer
        sushiCategories={sushiCategories}
        sushiMenu={sushiMenu}
        kitchenCategories={mainCategories}
        kitchenMenu={mainMenu}
      />
    </NextIntlClientProvider>,
  );
}

function itemRow(name: string) {
  return screen.getByRole("article", { name });
}

async function openSearch(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Gericht suchen" }));
  return screen.getByRole("searchbox", { name: "Gericht suchen" });
}

describe("normalizeMenuText", () => {
  it("strips Vietnamese diacritics and handles đ", () => {
    expect(normalizeMenuText("Phở")).toBe("pho");
    expect(normalizeMenuText("Bún Bò Nam Bộ")).toBe("bun bo nam bo");
    expect(normalizeMenuText("Đặc biệt")).toBe("dac biet");
    expect(normalizeMenuText("3S Rolls")).toBe("3s rolls");
  });
});

describe("MenuExplorer", () => {
  it("shows both menu sections without a cuisine switch", () => {
    renderMenu();

    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Sushi Menüs" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Maki" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Vorspeisen" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Gebratener Reis" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Sushi" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Vietnamesische Küche" }),
    ).toBeInTheDocument();
    expect(screen.getByText("115 Gerichte")).toBeInTheDocument();
    expect(screen.getByText("49 Gerichte")).toBeInTheDocument();

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image.getAttribute("alt")).toMatch(/^Symbolbild:/);
    }
    expect(screen.getAllByText("Symbolbild")).toHaveLength(2);
  });

  it("opens and closes the collapsed search and restores the full menu", async () => {
    const user = userEvent.setup();
    renderMenu();

    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    const trigger = screen.getByRole("button", { name: "Gericht suchen" });
    await user.click(trigger);

    const search = screen.getByRole("searchbox", {
      name: "Gericht suchen",
    });
    expect(search).toHaveFocus();
    expect(screen.getByText("164 Gerichte")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Suche schließen" }));
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Gericht suchen" }),
      ).toHaveFocus(),
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Maki" }),
    ).toBeInTheDocument();

    const nav = screen.getByRole("navigation", { name: "Menükategorien" });
    expect(within(nav).getAllByRole("link")).toHaveLength(21);
    expect(nav.children).toHaveLength(21);
    expect(nav.querySelectorAll('[aria-hidden="true"]')).toHaveLength(21);

    await user.click(screen.getByRole("button", { name: "Gericht suchen" }));
    const reopened = screen.getByRole("searchbox", {
      name: "Gericht suchen",
    });
    expect(reopened).toHaveValue("");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
  });

  it("maps every category to an emoji and localizes both heroes", () => {
    for (const category of [...sushiCategories, ...mainCategories]) {
      expect(categoryEmojis[category.id]).toBeTruthy();
    }

    for (const sectionCopy of Object.values(menuSectionsCopy)) {
      for (const section of [sectionCopy.sushi, sectionCopy.kitchen]) {
        expect(section.imageAlt.startsWith(`${section.symbol}:`)).toBe(true);
        expect(section.title.length).toBeGreaterThan(0);
        expect(section.count(2)).toContain("2");
      }
    }
  });

  it("searches dish names globally, normalizes diacritics, and shows the count", async () => {
    const user = userEvent.setup();
    renderMenu();
    const search = await openSearch(user);

    await user.type(search, "pho");

    expect(
      screen.getByRole("heading", { level: 3, name: "Phở" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Pho Tron" }),
    ).toBeInTheDocument();
    expect(screen.getByText("3 Gerichte")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "Maki" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "Sushi" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Vietnamesische Küche" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Nudelsuppen" }),
    ).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "3S");

    expect(
      screen.getByRole("heading", { level: 3, name: "3S Rolls" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "3S Salat" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "3S Spezial-Soße" }),
    ).toBeInTheDocument();
    expect(screen.getByText("5 Gerichte")).toBeInTheDocument();
  });

  it("shows one empty state when the search has no matches", async () => {
    const user = userEvent.setup();
    renderMenu();
    const search = await openSearch(user);
    await user.type(search, "zzzz");

    expect(screen.getByRole("status")).toHaveTextContent(
      "Keine Gerichte gefunden.",
    );
  });

  it("updates the price and variant-level allergens when a variant changes", async () => {
    const user = userEvent.setup();
    renderMenu();
    const row = itemRow("Japan Gyoza (4 Stk.)");
    expect(within(row).getByText("4,50 €")).toBeInTheDocument();
    expect(
      within(row).getByRole("link", { name: /B Erdnüsse/ }),
    ).toBeInTheDocument();

    await user.selectOptions(within(row).getByLabelText("Variante"), "B");

    expect(within(row).getByText("3,90 €")).toBeInTheDocument();
    expect(
      within(row).getByRole("link", { name: /A Eier/ }),
    ).toBeInTheDocument();
    expect(
      within(row).queryByRole("link", { name: /B Erdnüsse/ }),
    ).not.toBeInTheDocument();
  });

  it("shows variant-level allergen codes for Sommerrollen (item 3)", async () => {
    const user = userEvent.setup();
    renderMenu();
    const row = itemRow("Sommerrollen");
    expect(
      within(row).getByRole("link", { name: /E Krebstiere, F Lupinen/ }),
    ).toBeInTheDocument();

    await user.selectOptions(within(row).getByLabelText("Variante"), "C");

    expect(
      within(row).getByRole("link", { name: /A Eier, E Krebstiere/ }),
    ).toBeInTheDocument();
  });

  it("shows the confirmed 6,50 € prices for Pa5 and Pa7", () => {
    renderMenu();

    for (const name of ["Veggie Rolls", "Tori Rolls"]) {
      const row = itemRow(name);
      expect(within(row).getByText("6,50 €")).toBeInTheDocument();
      expect(within(row).getByText("8 Stk.")).toBeInTheDocument();
    }
  });

  it("shows the allergen fallback for items without any codes", () => {
    renderMenu();
    for (const name of [
      "Khoai Lang Chien",
      "Sauer-Scharf-Suppe",
      "Com Rang",
    ]) {
      const row = itemRow(name);
      expect(
        within(row).getByText("Allergene auf Anfrage"),
      ).toBeInTheDocument();
      expect(
        within(row).queryByRole("link", { name: /Allergene/ }),
      ).not.toBeInTheDocument();
    }
  });

  it("links decoded item-level allergen codes to the localized legend", () => {
    renderMenu();

    const row = itemRow("3S Rolls");
    const link = within(row).getByRole("link", {
      name: /Allergene & Zusatzstoffe:.*A Eier, C Fisch, F Lupinen/,
    });
    expect(link).toHaveAttribute("href", "/allergene");
  });

  it("prefixes the allergen legend path for English", () => {
    renderMenu("en");

    const row = itemRow("3S Rolls");
    const link = within(row).getByRole("link", {
      name: /Allergens & additives:.*A Eggs, C Fish, F Lupin/,
    });
    expect(link).toHaveAttribute("href", "/en/allergene");
  });

  it("does not render a variant selector for single-option items", () => {
    renderMenu();

    const row = itemRow("Veggie Rolls");
    expect(within(row).queryByRole("combobox")).not.toBeInTheDocument();
    expect(within(row).queryByLabelText("Variante")).not.toBeInTheDocument();
  });

  it("shows Special Rolls 4/8 pcs labels and prices", async () => {
    const user = userEvent.setup();
    renderMenu();

    const row = itemRow("3S Rolls");
    const select = within(row).getByLabelText("Variante");
    expect(select).toHaveValue("4pcs");
    expect(
      within(row).getByRole("option", { name: /4 Stk\./ }),
    ).toHaveTextContent("6,50");
    expect(
      within(row).getByRole("option", { name: /8 Stk\./ }),
    ).toHaveTextContent("7,50");
    expect(within(row).getByText("6,50 €")).toBeInTheDocument();

    await user.selectOptions(select, "8pcs");
    expect(within(row).getByText("7,50 €")).toBeInTheDocument();
  });

  it("does not render a vegan or vegetarian filter", () => {
    renderMenu();

    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /vegan|vegetarisch|vegetarian/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
  });
});
