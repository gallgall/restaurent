import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  addDaysToDateKey,
  getDateKeyInTimeZone,
} from "@/lib/validation/reservation";
import { resetRateLimitStore } from "@/lib/rate-limit";

const resendMocks = vi.hoisted(() => ({ send: vi.fn() }));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: resendMocks.send };
  },
}));

import { POST } from "./route";

function futureDate(days: number): string {
  return addDaysToDateKey(getDateKeyInTimeZone(new Date()), days);
}

function validBody(overrides: Record<string, unknown> = {}) {
  return {
    name: "Lan Nguyen",
    phone: "0341 1234567",
    email: "lan@example.com",
    date: futureDate(3),
    time: "18:00",
    partySize: 4,
    notes: "Fensterplatz bitte",
    privacy: true,
    website: "",
    renderedAt: Date.now() - 5_000,
    ...overrides,
  };
}

function post(body: unknown, ip = "203.0.113.10"): Promise<Response> {
  return POST(
    new Request("http://localhost/api/reservation", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": ip,
      },
      body: JSON.stringify(body),
    }),
  );
}

describe("POST /api/reservation", () => {
  beforeEach(() => {
    resetRateLimitStore();
    vi.stubEnv("RESEND_API_KEY", "re_test_secret");
    vi.stubEnv(
      "RESERVATION_TO_EMAIL",
      "reservations@example.com, owner@example.com",
    );
    vi.stubEnv("RESERVATION_FROM_EMAIL", "website@example.com");
    resendMocks.send.mockReset();
    resendMocks.send.mockResolvedValue({
      data: { id: "email_123" },
      error: null,
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("accepts a valid request and sends exactly one email", async () => {
    const body = validBody();
    const response = await post(body);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(resendMocks.send).toHaveBeenCalledTimes(1);

    const payload = resendMocks.send.mock.calls[0][0];
    expect(payload.from).toBe("website@example.com");
    expect(payload.to).toEqual([
      "reservations@example.com",
      "owner@example.com",
    ]);
    expect(payload.replyTo).toBe("lan@example.com");
    expect(payload.subject).toContain("Lan Nguyen");
    const [year, month, day] = body.date.split("-");
    expect(payload.text).toContain(`Datum: ${day}.${month}.${year}`);
    expect(payload.text).toContain("Personen: 4");
    expect(payload.text).toContain("Fensterplatz bitte");
    expect(JSON.stringify(payload)).not.toContain("re_test_secret");
  });

  it("rejects invalid payloads with a generic 400", async () => {
    const response = await post(validBody({ partySize: 13 }));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "invalid",
    });
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("rejects a filled honeypot", async () => {
    const response = await post(validBody({ website: "https://spam.example" }));

    expect(response.status).toBe(400);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("rejects requests submitted too quickly", async () => {
    const response = await post(validBody({ renderedAt: Date.now() }));

    expect(response.status).toBe(400);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("rejects requests without a timing token", async () => {
    const body = validBody();
    delete (body as { renderedAt?: number }).renderedAt;

    const response = await post(body);

    expect(response.status).toBe(400);
  });

  it("returns a safe error when the email environment is missing", async () => {
    vi.stubEnv("RESERVATION_FROM_EMAIL", "");

    const response = await post(validBody());
    const text = await response.text();

    expect(response.status).toBe(503);
    expect(JSON.parse(text)).toEqual({ ok: false, error: "unavailable" });
    expect(text).not.toContain("RESEND");
    expect(text).not.toContain("re_test_secret");
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("returns a generic error when sending fails", async () => {
    resendMocks.send.mockResolvedValue({
      data: null,
      error: { message: "domain not verified" },
    });

    const response = await post(validBody());

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "unavailable",
    });
  });

  it("rate limits repeated requests from the same address", async () => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await post({}, "198.51.100.7");
      expect(response.status).toBe(400);
    }

    const blocked = await post({}, "198.51.100.7");
    const payload = await blocked.json();

    expect(blocked.status).toBe(429);
    expect(payload).toEqual({ ok: false, error: "rate_limited" });
    expect(blocked.headers.get("retry-after")).toBeTruthy();
  });
});
