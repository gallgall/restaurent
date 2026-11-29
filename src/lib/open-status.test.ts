import { describe, expect, it } from "vitest";

import type { OpeningHours } from "@/content/types";

import { getOpenStatus } from "./open-status";

const everyDay12to22: OpeningHours = {
  timezone: "Europe/Berlin",
  days: {
    monday: [{ open: "12:00", close: "22:00" }],
    tuesday: [{ open: "12:00", close: "22:00" }],
    wednesday: [{ open: "12:00", close: "22:00" }],
    thursday: [{ open: "12:00", close: "22:00" }],
    friday: [{ open: "12:00", close: "22:00" }],
    saturday: [{ open: "12:00", close: "22:00" }],
    sunday: [{ open: "12:00", close: "22:00" }],
  },
};

describe("getOpenStatus in Europe/Berlin", () => {
  it("opens at 12:00 local and reports the closing time", () => {
    // 2026-11-29 is a Sunday; 11:00Z is 12:00 CET.
    expect(getOpenStatus(new Date("2026-11-29T11:00:00Z"), everyDay12to22)).toEqual({
      isOpen: true,
      closesAt: "22:00",
    });
  });

  it("is closed before opening", () => {
    expect(getOpenStatus(new Date("2026-11-29T10:30:00Z"), everyDay12to22).isOpen).toBe(
      false,
    );
  });

  it("is closed at 22:00 local", () => {
    expect(getOpenStatus(new Date("2026-11-29T21:00:00Z"), everyDay12to22).isOpen).toBe(
      false,
    );
  });

  it("is closed after 22:00 local", () => {
    expect(getOpenStatus(new Date("2026-11-29T21:30:00Z"), everyDay12to22).isOpen).toBe(
      false,
    );
  });
});
