import { describe, expect, it } from "vitest";

import { mainCategories, mainMenu } from "./main";

describe("main menu data", () => {
  it("has 10 categories, 49 items, 175 variant objects", () => {
    expect(mainCategories).toHaveLength(10);
    expect(mainMenu).toHaveLength(49);
    expect(mainMenu.flatMap((item) => item.variants)).toHaveLength(175);
    expect(
      mainMenu.flatMap((item) => item.variants).filter((variant) => variant.id !== "standard"),
    ).toHaveLength(146);
  });

  it("keeps the confirmed names and variant-level allergens", () => {
    expect(mainMenu.find((item) => item.id === "32")?.name.de).toBe("3S Salat");
    expect(mainMenu.find((item) => item.id === "75")?.name.de).toBe("3S Spezial-Soße");
    expect(mainMenu.some((item) => item.name.de.includes("Leo"))).toBe(false);
    expect(mainMenu.find((item) => item.id === "3")?.allergens).toEqual([]);
    expect(
      mainMenu
        .find((item) => item.id === "3")
        ?.variants.find((variant) => variant.id === "A")?.allergens,
    ).toEqual(["E", "F"]);
  });

  it("matches the owner's 2026-12-05 price list", () => {
    const expectedPrices: Record<string, number[]> = {
      "50": [1490],
      "51": [1590],
      "53": [1190],
      "54": [1290],
      "55": [1190],
      "65": [1190],
      "70": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "71": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "72": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "73": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "74": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "75": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "76": [990, 1090, 1090, 1290, 1190, 1190, 1190, 1490, 1090],
      "77": [990, 1190, 1190],
      "78": [1190, 1290, 1290, 1350, 1350, 1290, 1350, 1490, 1290],
      "79": [1190, 1290, 1290, 1350, 1350, 1290, 1350, 1490, 1290],
      "80": [1190, 1290, 1290, 1290, 1350, 1290, 1350, 1490, 1290],
      "81": [1050, 1190, 1250, 1090],
      "82": [1190, 1290, 1290, 1290, 1350, 1290, 1350, 1490, 1290],
      "83": [1050, 1190, 1150, 1190, 1350, 1190, 1290, 1490, 1090],
      "84": [1090, 1150, 1190, 1190, 1250, 1190, 1290, 1490, 1090],
      "86": [1090, 1150, 1190, 1290, 1250, 1190, 1290, 1490, 1090],
    };

    for (const [itemId, prices] of Object.entries(expectedPrices)) {
      const item = mainMenu.find((entry) => entry.id === itemId);
      expect(item).toBeDefined();
      expect(item?.variants.map((variant) => variant.priceCents)).toEqual(prices);
    }
  });

  it("validates shape, locales, categories, and prices", () => {
    const categoryIds = new Set(mainCategories.map((category) => category.id));
    for (const item of mainMenu) {
      expect(categoryIds.has(item.categoryId)).toBe(true);
      expect(item.name.de && item.name.en && item.name.vi).toBeTruthy();
      expect(item.description.de && item.description.en && item.description.vi).toBeTruthy();
      expect(item.variants.length).toBeGreaterThan(0);
      for (const variant of item.variants) {
        expect(variant.priceCents).toBeGreaterThan(0);
        expect(variant.label.de && variant.label.en && variant.label.vi).toBeTruthy();
      }
    }
  });
});
