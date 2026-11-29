import { describe, expect, it } from "vitest";

import { formatPriceCents } from "./format";

const normalizeSpace = (value: string) => value.replace(/ /g, " ");

describe("formatPriceCents", () => {
  it("formats cents as German euros", () => {
    expect(normalizeSpace(formatPriceCents(650))).toBe("6,50 €");
    expect(normalizeSpace(formatPriceCents(750))).toBe("7,50 €");
    expect(normalizeSpace(formatPriceCents(0))).toBe("0,00 €");
  });

  it("supports the other site locales", () => {
    expect(normalizeSpace(formatPriceCents(650, "en"))).toContain("6.50");
    expect(normalizeSpace(formatPriceCents(650, "vi"))).toContain("6,50");
  });
});
