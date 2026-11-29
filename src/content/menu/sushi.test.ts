import { describe, expect, it } from "vitest";

import { sushiCategories, sushiMenu } from "./sushi";

describe("sushi menu data", () => {
  it("has 11 categories, 115 items, 131 variant objects", () => {
    expect(sushiCategories.filter((category) => category.group === "sushi")).toHaveLength(11);
    expect(sushiMenu).toHaveLength(115);
    expect(sushiMenu.flatMap((item) => item.variants)).toHaveLength(131);
  });

  it("keeps P/Pa naming, Pa5/Pa7 prices, Temaki, F5, and Special Rolls sizes", () => {
    expect(sushiCategories.find((category) => category.id === "panierte-big")?.name.de).toBe(
      "Panierte Big Rolls",
    );
    expect(sushiCategories.find((category) => category.id === "panierte-mini")?.name.de).toBe(
      "Panierte Mini Rolls",
    );
    expect(sushiMenu.find((item) => item.id === "Pa5")?.variants[0].priceCents).toBe(650);
    expect(sushiMenu.find((item) => item.id === "Pa7")?.variants[0].priceCents).toBe(650);
    expect(sushiMenu.filter((item) => item.categoryId === "temaki")).toHaveLength(6);
    expect(sushiMenu.filter((item) => item.categoryId === "fire-special-nigiri")).toHaveLength(5);
    expect(sushiMenu.find((item) => item.id === "Sp1")?.variants.map((variant) => variant.priceCents)).toEqual([
      650, 750,
    ]);
  });

  it("validates locales, allergen codes, and the S11 Vietnamese translation", () => {
    for (const item of sushiMenu) {
      expect(item.name.de && item.name.en && item.name.vi).toBeTruthy();
      expect(item.description.de && item.description.en && item.description.vi).toBeTruthy();
      for (const code of item.allergens ?? []) {
        expect(/^[A-N]$/.test(code) || /^(1[0-3]|[1-9])$/.test(code)).toBe(true);
      }
      for (const variant of item.variants) {
        expect(variant.priceCents).toBeGreaterThan(0);
      }
    }
    const s11 = sushiMenu.find((item) => item.id === "S11");
    expect(s11?.description.vi).not.toBe(s11?.description.en);
  });
});
