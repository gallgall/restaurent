import type { LegendEntry, Localized } from "./types";

const note = (de: string, en: string, vi: string): Localized => ({ de, en, vi });

export const allergenLegend: LegendEntry[] = [
  { code: "A", label: { de: "Eier", en: "Eggs", vi: "Trứng" } },
  { code: "B", label: { de: "Erdnüsse", en: "Peanuts", vi: "Đậu phộng" } },
  { code: "C", label: { de: "Fisch", en: "Fish", vi: "Cá" } },
  {
    code: "D",
    label: {
      de: "Glutenhaltiges Getreide (Weizen, Roggen, Hafer, Dinkel)",
      en: "Gluten-containing cereals (wheat, rye, oats, spelt)",
      vi: "Ngũ cốc chứa gluten (lúa mì, lúa mạch đen, yến mạch, spelt)",
    },
  },
  { code: "E", label: { de: "Krebstiere", en: "Crustaceans", vi: "Động vật giáp xác" } },
  { code: "F", label: { de: "Lupinen", en: "Lupin", vi: "Hạt lupin" } },
  {
    code: "G",
    label: {
      de: "Milch einschließlich Lactose",
      en: "Milk including lactose",
      vi: "Sữa (bao gồm lactose)",
    },
  },
  {
    code: "H",
    label: { de: "Schalenfrüchte", en: "Tree nuts", vi: "Các loại hạt" },
    note: note(
      "H và I cùng ghi Schalenfrüchte trong legend gốc; cần xác nhận.",
      "H and I both say tree nuts in the source legend; confirm with the printer.",
      "H và I cùng ghi Schalenfrüchte trong legend gốc; cần xác nhận.",
    ),
  },
  {
    code: "I",
    label: { de: "Schalenfrüchte", en: "Tree nuts", vi: "Các loại hạt" },
    note: note(
      "H và I cùng ghi Schalenfrüchte trong legend gốc; cần xác nhận.",
      "H and I both say tree nuts in the source legend; confirm with the printer.",
      "H và I cùng ghi Schalenfrüchte trong legend gốc; cần xác nhận.",
    ),
  },
  { code: "J", label: { de: "Sellerie", en: "Celery", vi: "Cần tây" } },
  { code: "K", label: { de: "Senf", en: "Mustard", vi: "Mù tạt" } },
  { code: "L", label: { de: "Sesamsamen", en: "Sesame", vi: "Vừng" } },
  { code: "M", label: { de: "Soja", en: "Soy", vi: "Đậu nành" } },
  {
    code: "N",
    label: {
      de: "Weichtiere (Mollusken)",
      en: "Molluscs",
      vi: "Động vật thân mềm",
    },
  },
];

export const additiveLegend: LegendEntry[] = [
  { code: "1", label: { de: "mit Farbstoff", en: "with colour", vi: "có chất màu" } },
  {
    code: "2",
    label: { de: "coffeinhaltig", en: "contains caffeine", vi: "có caffeine" },
  },
  {
    code: "3",
    label: {
      de: "mit Antioxidationsmittel",
      en: "with antioxidant",
      vi: "có chất chống oxy hóa",
    },
  },
  {
    code: "4",
    label: {
      de: "Säuerungsmittel",
      en: "acidifier",
      vi: "chất điều chỉnh độ chua",
    },
  },
  {
    code: "5",
    label: {
      de: "mit Konservierungsmittel",
      en: "with preservative",
      vi: "có chất bảo quản",
    },
  },
  {
    code: "6",
    label: { de: "mit Süßstoff", en: "with sweetener", vi: "có chất tạo ngọt" },
  },
  {
    code: "7",
    label: {
      de: "enthält eine Phenylalaninquelle",
      en: "contains a source of phenylalanine",
      vi: "chứa nguồn phenylalanine",
    },
  },
  {
    code: "8",
    label: { de: "chininhaltig", en: "contains quinine", vi: "có quinine" },
  },
  {
    code: "9",
    label: { de: "Stabilisatoren", en: "stabilizers", vi: "chất ổn định" },
  },
  {
    code: "10",
    label: {
      de: "aufgeschäumt mit Stickoxydul",
      en: "aerated with nitrous oxide",
      vi: "tạo bọt bằng nitơ oxit",
    },
  },
  { code: "11", label: { de: "Taurin", en: "taurine", vi: "taurine" } },
  {
    code: "12",
    label: { de: "enthält Sulfite", en: "contains sulphites", vi: "chứa sulfite" },
    note: note(
      "Sulfite cũng là một trong 14 allergen theo LMIV; cần hiển thị phù hợp.",
      "Sulphites are also one of the 14 LMIV allergens; display them appropriately.",
      "Sulfite cũng là một trong 14 allergen theo LMIV; cần hiển thị phù hợp.",
    ),
  },
  {
    code: "13",
    label: {
      de: "Azorubin: Kann Aktivität und Aufmerksamkeit bei Kindern beeinträchtigen",
      en: "Azorubine: may affect activity and attention in children",
      vi: "Azorubin: có thể ảnh hưởng đến hoạt động và sự chú ý ở trẻ em",
    },
  },
];

export const allergenByCode = new Map(allergenLegend.map((entry) => [entry.code, entry]));
export const additiveByCode = new Map(additiveLegend.map((entry) => [entry.code, entry]));
