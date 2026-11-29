import {
  isReservationEmailConfigured,
  sendReservationEmail,
} from "@/lib/email";
import { checkRateLimit, getRateLimitKey } from "@/lib/rate-limit";
import { ReservationInputSchema } from "@/lib/validation/reservation";

/** Bots typically submit instantly; humans need at least a moment. */
const MIN_SUBMIT_DELAY_MS = 2_000;
const MAX_FORM_AGE_MS = 7 * 24 * 60 * 60 * 1_000;

function json(
  body: { ok: boolean; error?: string },
  status: number,
  headers?: HeadersInit,
): Response {
  return Response.json(body, { status, headers });
}

function invalidResponse(): Response {
  return json({ ok: false, error: "invalid" }, 400);
}

export async function POST(request: Request): Promise<Response> {
  const rate = checkRateLimit(getRateLimitKey(request.headers));
  if (!rate.allowed) {
    return json({ ok: false, error: "rate_limited" }, 429, {
      "Retry-After": String(rate.retryAfterSeconds),
    });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return invalidResponse();
  }

  if (typeof payload !== "object" || payload === null) {
    return invalidResponse();
  }

  const parsed = ReservationInputSchema.safeParse(payload);
  if (!parsed.success) {
    return invalidResponse();
  }

  const { renderedAt } = payload as { renderedAt?: unknown };
  if (typeof renderedAt !== "number" || !Number.isFinite(renderedAt)) {
    return invalidResponse();
  }

  const formAge = Date.now() - renderedAt;
  if (formAge < MIN_SUBMIT_DELAY_MS || formAge > MAX_FORM_AGE_MS) {
    return invalidResponse();
  }

  if (!isReservationEmailConfigured()) {
    return json({ ok: false, error: "unavailable" }, 503);
  }

  const data = parsed.data;

  try {
    const sent = await sendReservationEmail({
      name: data.name,
      phone: data.phone,
      email: data.email,
      date: data.date,
      time: data.time,
      partySize: data.partySize,
      notes: data.notes,
    });

    if (!sent.ok) {
      return json({ ok: false, error: "unavailable" }, 502);
    }
  } catch {
    return json({ ok: false, error: "unavailable" }, 502);
  }

  return json({ ok: true }, 200);
}
