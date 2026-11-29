import { Resend } from "resend";

export interface ReservationEmailData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: number;
  notes?: string;
}

export interface ReservationEnv {
  RESEND_API_KEY?: string;
  RESERVATION_TO_EMAIL?: string;
  RESERVATION_FROM_EMAIL?: string;
  [key: string]: string | undefined;
}

export type SendReservationEmailResult =
  | { ok: true; id: string | null }
  | { ok: false; reason: "not_configured" | "send_failed" };

function readEnv(value: string | undefined): string {
  return value?.trim() ?? "";
}

export function isReservationEmailConfigured(
  env: ReservationEnv = process.env,
): boolean {
  return Boolean(
    readEnv(env.RESEND_API_KEY) &&
      readEnv(env.RESERVATION_TO_EMAIL) &&
      readEnv(env.RESERVATION_FROM_EMAIL),
  );
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;
  return `${match[3]}.${match[2]}.${match[1]}`;
}

/**
 * Sends a reservation request to the restaurant through Resend. The API key
 * is read from the server environment only; the function never logs it and
 * never returns it to callers.
 */
export async function sendReservationEmail(
  data: ReservationEmailData,
  env: ReservationEnv = process.env,
): Promise<SendReservationEmailResult> {
  const apiKey = readEnv(env.RESEND_API_KEY);
  const to = readEnv(env.RESERVATION_TO_EMAIL);
  const from = readEnv(env.RESERVATION_FROM_EMAIL);

  if (!apiKey || !to || !from) {
    return { ok: false, reason: "not_configured" };
  }

  const recipients = to
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const notes = data.notes?.trim() || "–";
  const date = formatDate(data.date);
  const name = singleLine(data.name);

  const subject = `Neue Reservierungsanfrage – ${name} · ${date} ${data.time} · ${data.partySize} Personen`;

  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Telefon", data.phone],
    ["E-Mail", data.email || "–"],
    ["Datum", date],
    ["Uhrzeit", data.time],
    ["Personen", String(data.partySize)],
    ["Anmerkung", notes],
  ];

  const text = [
    "Neue Reservierungsanfrage über die Website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const html = [
    "<h1>Neue Reservierungsanfrage</h1>",
    "<dl>",
    ...rows.map(
      ([label, value]) =>
        `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`,
    ),
    "</dl>",
  ].join("");

  try {
    const resend = new Resend(apiKey);
    const { data: sent, error } = await resend.emails.send({
      from,
      to: recipients,
      subject,
      text,
      html,
      ...(data.email ? { replyTo: data.email } : {}),
    });

    if (error) {
      return { ok: false, reason: "send_failed" };
    }

    return { ok: true, id: sent?.id ?? null };
  } catch {
    return { ok: false, reason: "send_failed" };
  }
}
