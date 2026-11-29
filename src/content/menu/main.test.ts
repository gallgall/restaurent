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
