import { weekdays, type OpeningHours, type Weekday } from "@/content/types";

export interface OpenStatus {
  isOpen: boolean;
  closesAt?: string;
}

const weekdayIndex = new Map<Weekday, number>(
  weekdays.map((day, index) => [day, index]),
);

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function localWeekdayAndMinutes(
  now: Date,
  timeZone: string,
): { weekday: Weekday; minutes: number } {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(now).map((part) => [part.type, part.value]),
  );
  const weekday = parts.weekday.toLowerCase() as Weekday;
  const hours = Number(parts.hour) % 24;
  const minutes = Number(parts.minute);

  return { weekday, minutes: hours * 60 + minutes };
}

/**
 * Returns whether the restaurant is open at the given instant, evaluated in
 * the opening-hours timezone (Europe/Berlin for this project). End times are
 * exclusive: at the closing time the restaurant is closed.
 */
export function getOpenStatus(now: Date, hours: OpeningHours): OpenStatus {
  const { weekday, minutes } = localWeekdayAndMinutes(now, hours.timezone);

  for (const interval of hours.days[weekday] ?? []) {
    const start = toMinutes(interval.open);
    const end = toMinutes(interval.close);

    if (start < end) {
      if (minutes >= start && minutes < end) {
        return { isOpen: true, closesAt: interval.close };
      }
      continue;
    }

    // Overnight interval (e.g. 18:00–02:00) started today.
    if (minutes >= start) {
      return { isOpen: true, closesAt: interval.close };
    }
  }

  // Check yesterday's overnight interval spilling into today.
  const todayIndex = weekdayIndex.get(weekday);
  if (todayIndex === undefined) {
    return { isOpen: false };
  }
  const previousDay = weekdays[(todayIndex + 6) % 7];

  for (const interval of hours.days[previousDay] ?? []) {
    const start = toMinutes(interval.open);
    const end = toMinutes(interval.close);
    if (start >= end && minutes < end) {
      return { isOpen: true, closesAt: interval.close };
    }
  }

  return { isOpen: false };
}
