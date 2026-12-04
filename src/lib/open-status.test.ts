import { describe, expect, it } from "vitest";

import type { OpeningHours } from "@/content/types";

import { getOpenStatus } from "./open-status";

const everyDay11to21: OpeningHours = {
  timezone: "Europe/Berlin",
  days: {
    monday: [{ open: "11:00", close: "21:00" }],
    tuesday: [{ open: "11:00", close: "21:00" }],
    wednesday: [{ open: "11:00", close: "21:00" }],
    thursday: [{ open: "11:00", close: "21:00" }],
    friday: [{ open: "11:00", close: "21:00" }],
    saturday: [{ open: "11:00", close: "21:00" }],
    sunday: [{ open: "11:00", close: "21:00" }],
  },
};

describe("getOpenStatus in Europe/Berlin", () => {
  it("opens at 11:00 local and reports the closing time", () => {
    // 2026-11-29 is a Sunday; 10:00Z is 11:00 CET.
    expect(getOpenStatus(new Date("2026-11-29T10:00:00Z"), everyDay11to21)).toEqual({
      isOpen: true,
      closesAt: "21:00",
    });
  });

  it("is closed before opening", () => {
    expect(getOpenStatus(new Date("2026-11-29T09:30:00Z"), everyDay11to21).isOpen).toBe(
      false,
    );
  });

  it("is closed at 21:00 local", () => {
    expect(getOpenStatus(new Date("2026-11-29T20:00:00Z"), everyDay11to21).isOpen).toBe(
      false,
    );
  });

  it("is closed after 21:00 local", () => {
    expect(getOpenStatus(new Date("2026-11-29T20:30:00Z"), everyDay11to21).isOpen).toBe(
      false,
    );
  });
});
