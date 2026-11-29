import { z } from "zod";

export const locales = ["de", "en", "vi"] as const;
export type Locale = (typeof locales)[number];
export type Localized = Record<Locale, string>;

export const weekdays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;
export type Weekday = (typeof weekdays)[number];

export const localizedSchema = z.object({
  de: z.string().min(1),
  en: z.string().min(1),
  vi: z.string().min(1),
});

export const allergenCodeSchema = z
  .string()
  .regex(/^(?:[A-N]|1[0-3]|[1-9])$/, "Unknown allergen/additive code");

export const dietTagSchema = z.enum(["vegan", "vegetarian", "spicy"]);

export const menuVariantSchema = z.object({
  id: z.string().min(1),
  label: localizedSchema,
  priceCents: z.number().int().positive(),
  allergens: z.array(allergenCodeSchema).optional(),
  diet: z.array(dietTagSchema).optional(),
});

export const menuItemSchema = z.object({
  id: z.string().min(1),
  categoryId: z.string().min(1),
  name: localizedSchema,
  description: localizedSchema,
  variants: z.array(menuVariantSchema).min(1),
  allergens: z.array(allergenCodeSchema).optional(),
  tags: z.array(dietTagSchema).optional(),
  featured: z.boolean().optional(),
  image: z.string().optional(),
});

export const menuCategorySchema = z.object({
  id: z.string().min(1),
  group: z.enum(["sushi", "kitchen"]),
  name: localizedSchema,
  order: z.number().int().nonnegative(),
});

export const menuSchema = z.object({
  categories: z.array(menuCategorySchema).min(1),
  items: z.array(menuItemSchema).min(1),
});

export const openingIntervalSchema = z.object({
  open: z.string().regex(/^\d{2}:\d{2}$/),
  close: z.string().regex(/^\d{2}:\d{2}$/),
});

export const openingHoursSchema = z.object({
  timezone: z.string().min(1),
  days: z.record(z.enum(weekdays), z.array(openingIntervalSchema).min(1)),
});

export const legendEntrySchema = z.object({
  code: z.string().min(1),
  label: localizedSchema,
  note: localizedSchema.optional(),
});

export type MenuVariant = z.infer<typeof menuVariantSchema>;
export type MenuItem = z.infer<typeof menuItemSchema>;
export type MenuCategory = z.infer<typeof menuCategorySchema>;
export type Menu = z.infer<typeof menuSchema>;
export type OpeningInterval = z.infer<typeof openingIntervalSchema>;
export type OpeningHours = z.infer<typeof openingHoursSchema>;
export type LegendEntry = z.infer<typeof legendEntrySchema>;

export interface SiteConfig {
  name: string;
  address: {
    street: string;
    postalCode: string;
    city: string;
    country: string;
  };
  phones: string[];
  email: string | null;
  url: string;
  map: {
    latitude: number;
    longitude: number;
  };
  socials: {
    instagram: string | null;
    facebook: string | null;
  };
  hoursNote: Localized;
}
