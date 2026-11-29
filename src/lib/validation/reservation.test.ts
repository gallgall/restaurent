import { describe, expect, it } from "vitest";

import {
  createReservationSchema,
  defaultReservationMessages,
  getDateKeyInTimeZone,
  getReservationTimeSlots,
  parseZonedDateTime,
  type ReservationFormValues,
} from "./reservation";

// 2026-12-01 11:00 in Europe/Berlin (CET, UTC+1).
const NOW = new Date("2026-12-01T10:00:00.000Z");
const schema = createReservationSchema({ now: NOW });

function validInput(
  overrides: Partial<ReservationFormValues> = {},
): ReservationFormValues {
  return {
    name: "Lan Nguyen",
    phone: "0341 1234567",
    email: "lan@example.com",
    date: "2026-12-05",
    time: "18:00",
    partySize: 4,
    notes: "Fensterplatz bitte",
    privacy: true,
    website: "",
    ...overrides,
  };
}

function issuePaths(overrides: Partial<ReservationFormValues> = {}) {
  const result = schema.safeParse(validInput(overrides));
  if (result.success) return [];
  return result.error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
}

describe("reservation validation", () => {
  it("accepts a valid request and trims text fields", () => {
    const result = schema.safeParse(
      validInput({ name: "  Lan Nguyen  ", notes: "  ruhiger Tisch  " }),
    );

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Lan Nguyen");
      expect(result.data.notes).toBe("ruhiger Tisch");
    }
  });

  it("rejects dates in the past", () => {
    expect(issuePaths({ date: "2026-11-30" })).toEqual([
      { path: "date", message: defaultReservationMessages.datePast },
    ]);
  });

  it("allows today plus 30 days but rejects day 31", () => {
    expect(schema.safeParse(validInput({ date: "2026-12-31" })).success).toBe(
      true,
    );
    expect(issuePaths({ date: "2027-01-01" })).toEqual([
      { path: "date", message: defaultReservationMessages.dateTooFar },
    ]);
  });

  it("rejects impossible calendar dates", () => {
    expect(issuePaths({ date: "2026-02-31" })[0]?.path).toBe("date");
  });

  it("rejects times outside the 12:00-22:00 opening hours", () => {
    expect(issuePaths({ time: "11:00" })).toEqual([
      { path: "time", message: defaultReservationMessages.timeOutsideHours },
    ]);
    expect(issuePaths({ time: "22:00" })[0]?.path).toBe("time");
    expect(schema.safeParse(validInput({ time: "21:45" })).success).toBe(true);
  });

  it("requires at least two hours of lead time", () => {
    expect(issuePaths({ date: "2026-12-01", time: "12:00" })).toEqual([
      { path: "time", message: defaultReservationMessages.tooSoon },
    ]);
    // Exactly two hours ahead (13:00 Berlin = 12:00 UTC) is accepted.
    expect(
      schema.safeParse(validInput({ date: "2026-12-01", time: "13:00" }))
        .success,
    ).toBe(true);
  });

  it("evaluates today and the 30-day window in Europe/Berlin", () => {
    // 2026-12-01T23:30Z is already 2026-12-02 00:30 in Berlin.
    const lateSchema = createReservationSchema({
      now: new Date("2026-12-01T23:30:00.000Z"),
    });
    expect(
      lateSchema.safeParse(
        validInput({ date: "2026-12-01", time: "18:00" }),
      ).success,
    ).toBe(false);
    expect(
      lateSchema.safeParse(
        validInput({ date: "2026-12-02", time: "12:00" }),
      ).success,
    ).toBe(true);
  });

  it("enforces a party size between 1 and 12", () => {
    expect(issuePaths({ partySize: 0 })[0]?.path).toBe("partySize");
    expect(issuePaths({ partySize: 13 })[0]?.path).toBe("partySize");
    expect(schema.safeParse(validInput({ partySize: 1 })).success).toBe(true);
    expect(schema.safeParse(validInput({ partySize: 12 })).success).toBe(true);
  });

  it("requires privacy consent", () => {
    expect(issuePaths({ privacy: false })).toEqual([
      { path: "privacy", message: defaultReservationMessages.privacy },
    ]);
  });

  it("rejects a filled honeypot", () => {
    expect(issuePaths({ website: "https://spam.example" })[0]?.path).toBe(
      "website",
    );
  });

  it("validates email only when provided", () => {
    expect(schema.safeParse(validInput({ email: "" })).success).toBe(true);
    expect(issuePaths({ email: "not-an-email" })[0]?.path).toBe("email");
  });

  it("validates phone numbers", () => {
    expect(issuePaths({ phone: "abc" })[0]?.path).toBe("phone");
    expect(issuePaths({ phone: "123" })[0]?.path).toBe("phone");
    expect(
      schema.safeParse(validInput({ phone: "+49 (0)341 24706728" })).success,
    ).toBe(true);
  });

  it("limits notes to 500 characters", () => {
    expect(issuePaths({ notes: "x".repeat(501) })[0]?.path).toBe("notes");
    expect(schema.safeParse(validInput({ notes: "x".repeat(500) })).success).toBe(
      true,
    );
  });

  it("uses injected localized messages", () => {
    const localized = createReservationSchema({
      now: NOW,
      messages: { party: "custom party message" },
    });
    const result = localized.safeParse(validInput({ partySize: 13 }));

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe("custom party message");
    }
  });
});

describe("Europe/Berlin date helpers", () => {
  it("parses winter and summer wall-clock times to UTC", () => {
    expect(
      parseZonedDateTime("2026-12-05", "18:00")?.toISOString(),
    ).toBe("2026-12-05T17:00:00.000Z");
    expect(
      parseZonedDateTime("2026-07-04", "18:00")?.toISOString(),
    ).toBe("2026-07-04T16:00:00.000Z");
  });

  it("returns null for DST-gap times", () => {
    expect(parseZonedDateTime("2026-03-29", "02:30")).toBeNull();
  });

  it("formats date keys in the requested zone", () => {
    expect(
      getDateKeyInTimeZone(new Date("2026-12-01T23:30:00.000Z")),
    ).toBe("2026-12-02");
  });

  it("builds half-hour slots inside opening hours", () => {
    const slots = getReservationTimeSlots();

    expect(slots[0]).toBe("12:00");
    expect(slots.at(-1)).toBe("21:30");
    expect(slots).toHaveLength(20);
    expect(slots).not.toContain("22:00");
    expect(slots[1]).toBe("12:30");
  });
});
