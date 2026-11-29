import { beforeEach, describe, expect, it } from "vitest";

import {
  checkRateLimit,
  getRateLimitKey,
  resetRateLimitStore,
} from "./rate-limit";

describe("in-memory rate limiter", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("allows requests up to the limit and rejects the next one", () => {
    const options = { limit: 2, windowMs: 10_000, now: 1_000 };

    expect(checkRateLimit("ip", options)).toMatchObject({
      allowed: true,
      remaining: 1,
    });
    expect(checkRateLimit("ip", options)).toMatchObject({
      allowed: true,
      remaining: 0,
    });
    expect(checkRateLimit("ip", options)).toMatchObject({
      allowed: false,
      remaining: 0,
      retryAfterSeconds: 10,
    });
  });

  it("keeps separate buckets per key", () => {
    const options = { limit: 1, windowMs: 10_000, now: 1_000 };

    expect(checkRateLimit("a", options).allowed).toBe(true);
    expect(checkRateLimit("b", options).allowed).toBe(true);
    expect(checkRateLimit("a", options).allowed).toBe(false);
  });

  it("resets after the window expires", () => {
    const options = { limit: 1, windowMs: 1_000, now: 1_000 };

    expect(checkRateLimit("ip", options).allowed).toBe(true);
    expect(checkRateLimit("ip", { ...options, now: 1_500 }).allowed).toBe(
      false,
    );
    expect(checkRateLimit("ip", { ...options, now: 2_001 }).allowed).toBe(true);
  });

  it("derives the key from proxy headers", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.9, 10.0.0.1",
    });

    expect(getRateLimitKey(headers)).toBe("reservation:10.0.0.1");
    expect(
      getRateLimitKey(
        new Headers({
          "cf-connecting-ip": "198.51.100.4",
          "x-forwarded-for": "203.0.113.9",
        }),
      ),
    ).toBe("reservation:198.51.100.4");
    expect(getRateLimitKey(new Headers())).toBe("reservation:unknown");
  });
});
