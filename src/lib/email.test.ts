import { beforeEach, describe, expect, it, vi } from "vitest";

const resendMocks = vi.hoisted(() => ({ send: vi.fn() }));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: resendMocks.send };
  },
}));

import {
  isReservationEmailConfigured,
  sendReservationEmail,
  type ReservationEmailData,
  type ReservationEnv,
} from "./email";

const env: ReservationEnv = {
  RESEND_API_KEY: "re_test_secret",
  RESERVATION_TO_EMAIL: "reservations@example.com, owner@example.com",
  RESERVATION_FROM_EMAIL: "website@example.com",
};

const data: ReservationEmailData = {
  name: "Lan Nguyen",
  phone: "0341 1234567",
  email: "lan@example.com",
  date: "2026-12-05",
  time: "18:00",
  partySize: 4,
  notes: "Fensterplatz bitte",
};

describe("sendReservationEmail", () => {
  beforeEach(() => {
    resendMocks.send.mockReset();
    resendMocks.send.mockResolvedValue({
      data: { id: "email_123" },
      error: null,
    });
  });

  it("reports missing configuration without calling Resend", async () => {
    expect(isReservationEmailConfigured({})).toBe(false);
    expect(
      isReservationEmailConfigured({ ...env, RESEND_API_KEY: "  " }),
    ).toBe(false);

    const result = await sendReservationEmail(data, {});

    expect(result).toEqual({ ok: false, reason: "not_configured" });
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("sends the request through Resend with restaurant-facing details", async () => {
    const result = await sendReservationEmail(data, env);

    expect(result).toEqual({ ok: true, id: "email_123" });
    expect(resendMocks.send).toHaveBeenCalledTimes(1);

    const payload = resendMocks.send.mock.calls[0][0];
    expect(payload.from).toBe("website@example.com");
    expect(payload.to).toEqual([
      "reservations@example.com",
      "owner@example.com",
    ]);
    expect(payload.replyTo).toBe("lan@example.com");
    expect(payload.subject).toContain("Lan Nguyen");
    expect(payload.subject).toContain("05.12.2026");
    expect(payload.text).toContain("Personen: 4");
    expect(payload.text).toContain("Fensterplatz bitte");
    expect(JSON.stringify(result)).not.toContain("re_test_secret");
  });

  it("escapes customer input in the HTML body", async () => {
    await sendReservationEmail(
      { ...data, name: "<script>alert(1)</script>" },
      env,
    );

    const payload = resendMocks.send.mock.calls[0][0];
    expect(payload.html).not.toContain("<script>");
    expect(payload.html).toContain("&lt;script&gt;");
    expect(payload.subject).not.toContain("\n");
  });

  it("returns a generic failure when Resend reports an error", async () => {
    resendMocks.send.mockResolvedValue({
      data: null,
      error: { message: "domain not verified" },
    });

    const result = await sendReservationEmail(data, env);

    expect(result).toEqual({ ok: false, reason: "send_failed" });
  });

  it("returns a generic failure when Resend throws", async () => {
    resendMocks.send.mockRejectedValue(new Error("network down"));

    const result = await sendReservationEmail(data, env);

    expect(result).toEqual({ ok: false, reason: "send_failed" });
  });
});
