import { describe, expect, it } from "vitest";

import {
  additiveLegend,
  allergenLegend,
  openingHours,
  siteConfig,
} from "@/content";

describe("site content", () => {
  it("uses the confirmed restaurant identity", () => {
    expect(siteConfig.name).toBe("3S Sushi");
    expect(siteConfig.address.street).toBe("Lützner Str. 133");
    expect(siteConfig.address.postalCode).toBe("04179");
    expect(siteConfig.address.city).toBe("Leipzig");
    expect(siteConfig.phones).toHaveLength(2);
  });

  it("has the complete allergen legend and localized labels", () => {
    expect(allergenLegend).toHaveLength(14);
    expect(additiveLegend).toHaveLength(13);
    expect(new Set(allergenLegend.map((entry) => entry.code)).size).toBe(14);
    for (const entry of [...allergenLegend, ...additiveLegend]) {
      expect(entry.label.de).toBeTruthy();
      expect(entry.label.en).toBeTruthy();
      expect(entry.label.vi).toBeTruthy();
    }
  });

  it("has opening hours for every weekday", () => {
    expect(Object.keys(openingHours.days)).toHaveLength(7);
    for (const intervals of Object.values(openingHours.days)) {
      expect(intervals.length).toBeGreaterThan(0);
    }
  });
});
