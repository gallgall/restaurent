import type { OpeningHours, Weekday } from "./types";

const dailyInterval = { open: "12:00", close: "22:00" };

export const openingHours: OpeningHours = {
  timezone: "Europe/Berlin",
  days: {
    monday: [dailyInterval],
    tuesday: [dailyInterval],
    wednesday: [dailyInterval],
    thursday: [dailyInterval],
    friday: [dailyInterval],
    saturday: [dailyInterval],
    sunday: [dailyInterval],
  } satisfies Record<Weekday, { open: string; close: string }[]>,
};
