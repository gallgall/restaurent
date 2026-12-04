import { z } from "zod";

import { openingHours } from "@/content/hours";
import { weekdays, type OpeningHours, type Weekday } from "@/content/types";

export const RESERVATION_TIME_ZONE = "Europe/Berlin";
export const MIN_LEAD_MINUTES = 120;
export const MAX_ADVANCE_DAYS = 30;
export const MAX_PARTY_SIZE = 12;
export const MAX_NOTES_LENGTH = 500;
export const MAX_NAME_LENGTH = 100;

export interface ReservationValidationMessages {
  name: string;
  phone: string;
  email: string;
  dateInvalid: string;
  datePast: string;
  dateTooFar: string;
  timeInvalid: string;
  timeOutsideHours: string;
  tooSoon: string;
  party: string;
  notes: string;
  privacy: string;
  honeypot: string;
}

/** German defaults are used by the API route; the form passes localized ones. */
export const defaultReservationMessages: ReservationValidationMessages = {
  name: "Bitte geben Sie Ihren Namen an (mindestens 2 Zeichen).",
  phone: "Bitte geben Sie eine gültige Telefonnummer an.",
  email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
  dateInvalid: "Bitte wählen Sie ein gültiges Datum.",
  datePast: "Das Datum liegt in der Vergangenheit.",
  dateTooFar: "Reservierungen sind bis 30 Tage im Voraus möglich.",
  timeInvalid: "Bitte wählen Sie eine Uhrzeit.",
  timeOutsideHours: "Wir sind täglich von 11:00 bis 21:00 Uhr geöffnet.",
  tooSoon: "Reservierungen sind mindestens 2 Stunden im Voraus möglich.",
  party:
    "Bitte wählen Sie 1 bis 12 Personen. Für größere Gruppen rufen Sie uns bitte an.",
  notes: "Die Anmerkung darf höchstens 500 Zeichen lang sein.",
  privacy: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  honeypot: "Ungültige Anfrage.",
};

export interface ReservationSchemaOptions {
  /** Injectable clock for tests; defaults to the current time at validation. */
  now?: Date;
  hours?: OpeningHours;
  messages?: Partial<ReservationValidationMessages>;
}

interface DateParts {
  year: number;
  month: number;
  day: number;
}

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
const PHONE_PATTERN = /^[+()\d\s/-]+$/;
const emailSchema = z.email();

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function parseDateKey(dateKey: string): DateParts | null {
  const match = DATE_KEY_PATTERN.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

function splitTime(time: string): { hour: number; minute: number } | null {
  const match = TIME_PATTERN.exec(time);
  if (!match) return null;
  return { hour: Number(match[1]), minute: Number(match[2]) };
}

function toMinutes(time: string): number {
  const parts = splitTime(time);
  return parts ? parts.hour * 60 + parts.minute : Number.NaN;
}

function formatMinutes(minutes: number): string {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

/** Returns the wall-clock date in `timeZone` as YYYY-MM-DD. */
export function getDateKeyInTimeZone(
  date: Date,
  timeZone: string = RESERVATION_TIME_ZONE,
): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const lookup = Object.fromEntries(
    parts.map((part) => [part.type, part.value]),
  );
  return `${lookup.year}-${lookup.month}-${lookup.day}`;
}

/** Adds whole calendar days to a YYYY-MM-DD key, ignoring time zones. */
export function addDaysToDateKey(dateKey: string, days: number): string {
  const parts = parseDateKey(dateKey);
  if (!parts) return dateKey;
  const shifted = new Date(
    Date.UTC(parts.year, parts.month - 1, parts.day + days),
  );
  return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(
    shifted.getUTCDate(),
  )}`;
}

/**
 * Converts a Europe/Berlin wall-clock date and time into an instant. Returns
 * null for invalid calendar dates and for local times skipped by DST.
 */
export function parseZonedDateTime(
  dateKey: string,
  time: string,
  timeZone: string = RESERVATION_TIME_ZONE,
): Date | null {
  const date = parseDateKey(dateKey);
  const clock = splitTime(time);
  if (!date || !clock) return null;

  const utcGuess = Date.UTC(
    date.year,
    date.month - 1,
    date.day,
    clock.hour,
    clock.minute,
  );

  const offset = timeZoneOffsetMs(new Date(utcGuess), timeZone);
  let instant = new Date(utcGuess - offset);
  const correctedOffset = timeZoneOffsetMs(instant, timeZone);
  if (correctedOffset !== offset) {
    instant = new Date(utcGuess - correctedOffset);
  }

  const roundTripTime = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(instant);

  if (getDateKeyInTimeZone(instant, timeZone) !== dateKey) return null;
  if (roundTripTime !== time) return null;

  return instant;
}

function timeZoneOffsetMs(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const lookup = Object.fromEntries(
    parts.map((part) => [part.type, part.value]),
  );
  const asUtc = Date.UTC(
    Number(lookup.year),
    Number(lookup.month) - 1,
    Number(lookup.day),
    Number(lookup.hour) % 24,
    Number(lookup.minute),
    Number(lookup.second),
  );
  return asUtc - date.getTime();
}

function weekdayFromDateKey(dateKey: string): Weekday {
  const parts = parseDateKey(dateKey);
  if (!parts) return "monday";
  const day = new Date(
    Date.UTC(parts.year, parts.month - 1, parts.day),
  ).getUTCDay();
  // getUTCDay: 0 = Sunday. `weekdays` is Monday-first.
  return weekdays[(day + 6) % 7];
}

export function isPlausiblePhone(value: string): boolean {
  if (!PHONE_PATTERN.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 6 && digits.length <= 15;
}

/** Half-hour slots that fit inside the configured opening hours. */
export function getReservationTimeSlots(
  hours: OpeningHours = openingHours,
): string[] {
  const slots = new Set<string>();
  for (const intervals of Object.values(hours.days)) {
    for (const interval of intervals) {
      const start = toMinutes(interval.open);
      const end = toMinutes(interval.close);
      if (Number.isNaN(start) || Number.isNaN(end) || start >= end) continue;
      for (let minutes = start; minutes < end; minutes += 30) {
        slots.add(formatMinutes(minutes));
      }
    }
  }
  return [...slots].sort();
}

function buildReservationBaseSchema(messages: ReservationValidationMessages) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, messages.name)
      .max(MAX_NAME_LENGTH, messages.name),
    phone: z
      .string()
      .trim()
      .min(6, messages.phone)
      .max(30, messages.phone)
      .refine(isPlausiblePhone, messages.phone),
    email: z
      .string()
      .trim()
      .max(200, messages.email)
      .refine(
        (value) => value === "" || emailSchema.safeParse(value).success,
        messages.email,
      ),
    date: z.string().regex(DATE_KEY_PATTERN, messages.dateInvalid),
    time: z.string().regex(TIME_PATTERN, messages.timeInvalid),
    partySize: z
      .number()
      .int(messages.party)
      .min(1, messages.party)
      .max(MAX_PARTY_SIZE, messages.party),
    notes: z.string().trim().max(MAX_NOTES_LENGTH, messages.notes).optional(),
    privacy: z.boolean().refine((value) => value === true, messages.privacy),
    website: z.string().max(0, messages.honeypot).optional(),
  });
}

export type ReservationFormValues = z.infer<
  ReturnType<typeof buildReservationBaseSchema>
>;

export function createReservationSchema(
  options: ReservationSchemaOptions = {},
) {
  const messages: ReservationValidationMessages = {
    ...defaultReservationMessages,
    ...options.messages,
  };
  const hours = options.hours ?? openingHours;

  return buildReservationBaseSchema(messages).superRefine((value, ctx) => {
    const now = options.now ?? new Date();
    const dateParts = parseDateKey(value.date);
    if (!dateParts) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: messages.dateInvalid,
      });
      return;
    }

    const todayKey = getDateKeyInTimeZone(now, hours.timezone);
    const lastKey = addDaysToDateKey(todayKey, MAX_ADVANCE_DAYS);

    if (value.date < todayKey) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: messages.datePast,
      });
      return;
    }

    if (value.date > lastKey) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: messages.dateTooFar,
      });
      return;
    }

    const reservationAt = parseZonedDateTime(
      value.date,
      value.time,
      hours.timezone,
    );
    if (!reservationAt) {
      ctx.addIssue({
        code: "custom",
        path: ["time"],
        message: messages.timeInvalid,
      });
      return;
    }

    const minutes = toMinutes(value.time);
    const weekday = weekdayFromDateKey(value.date);
    const withinOpeningHours = (hours.days[weekday] ?? []).some((interval) => {
      const open = toMinutes(interval.open);
      const close = toMinutes(interval.close);
      if (Number.isNaN(open) || Number.isNaN(close)) return false;
      return open < close
        ? minutes >= open && minutes < close
        : minutes >= open || minutes < close;
    });

    if (!withinOpeningHours) {
      ctx.addIssue({
        code: "custom",
        path: ["time"],
        message: messages.timeOutsideHours,
      });
      return;
    }

    if (
      reservationAt.getTime() - now.getTime() <
      MIN_LEAD_MINUTES * 60_000
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["time"],
        message: messages.tooSoon,
      });
    }
  });
}

/** Server-side schema with German defaults and a live clock. */
export const ReservationInputSchema = createReservationSchema();

export type ReservationInput = z.infer<typeof ReservationInputSchema>;
