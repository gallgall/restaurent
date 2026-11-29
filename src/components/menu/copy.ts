import type { Locale } from "@/content/types";

export interface MenuSectionCopy {
  kicker: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  symbol: string;
  count: (count: number) => string;
}

export const menuSectionsCopy: Record<
  Locale,
  { sushi: MenuSectionCopy; kitchen: MenuSectionCopy }
> = {
  de: {
    sushi: {
      kicker: "01 · Sushi",
      title: "Sushi",
      intro: "Maki, Nigiri, Inside-Out und Special Rolls – frisch gerollt.",
      imageSrc: "/images/signature-deluxe.jpg",
      imageAlt: "Symbolbild: Sushi-Platte mit verschiedenen Rollen und Nigiri",
      symbol: "Symbolbild",
      count: (count) => `${count} ${count === 1 ? "Gericht" : "Gerichte"}`,
    },
    kitchen: {
      kicker: "02 · Vietnamesische Küche",
      title: "Vietnamesische Küche",
      intro: "Phở, Bún Bò Nam Bộ, Currys und Bowls – frisch gekocht.",
      imageSrc: "/images/pho.jpg",
      imageAlt: "Symbolbild: Phở mit frischen Kräutern",
      symbol: "Symbolbild",
      count: (count) => `${count} ${count === 1 ? "Gericht" : "Gerichte"}`,
    },
  },
  en: {
    sushi: {
      kicker: "01 · Sushi",
      title: "Sushi",
      intro: "Maki, nigiri, inside-out and special rolls — freshly rolled.",
      imageSrc: "/images/signature-deluxe.jpg",
      imageAlt: "Symbol image: sushi platter with assorted rolls and nigiri",
      symbol: "Symbol image",
      count: (count) => `${count} ${count === 1 ? "dish" : "dishes"}`,
    },
    kitchen: {
      kicker: "02 · Vietnamese Kitchen",
      title: "Vietnamese Kitchen",
      intro: "Phở, bún bò nam bộ, curries and bowls — freshly cooked.",
      imageSrc: "/images/pho.jpg",
      imageAlt: "Symbol image: phở with fresh herbs",
      symbol: "Symbol image",
      count: (count) => `${count} ${count === 1 ? "dish" : "dishes"}`,
    },
  },
  vi: {
    sushi: {
      kicker: "01 · Sushi",
      title: "Sushi",
      intro: "Maki, nigiri, inside-out và special rolls – cuộn tươi.",
      imageSrc: "/images/signature-deluxe.jpg",
      imageAlt: "Hình minh họa: đĩa sushi với nhiều loại cuộn và nigiri",
      symbol: "Hình minh họa",
      count: (count) => `${count} món`,
    },
    kitchen: {
      kicker: "02 · Ẩm thực Việt",
      title: "Ẩm thực Việt",
      intro: "Phở, bún bò Nam Bộ, cà ri và bowl – nấu mới.",
      imageSrc: "/images/pho.jpg",
      imageAlt: "Hình minh họa: phở với rau thơm tươi",
      symbol: "Hình minh họa",
      count: (count) => `${count} món`,
    },
  },
};

export const categoryEmojis: Record<string, string> = {
  "sushi-menus": "🍱",
  maki: "🍣",
  "inside-out": "🍥",
  "crunchy-inside-out": "🍤",
  sashimi: "🐟",
  nigiri: "🍣",
  "panierte-big": "🍤",
  "panierte-mini": "🥟",
  "special-rolls": "✨",
  "fire-special-nigiri": "🔥",
  temaki: "🌯",
  vorspeisen: "🥟",
  salate: "🥗",
  suppen: "🍲",
  teriyaki: "🍗",
  "poke-bowl": "🥣",
  "wok-gerichte": "🍚",
  nudelsuppen: "🍜",
  nudelsalate: "🥢",
  "gebratene-nudeln": "🍝",
  "gebratener-reis": "🍛",
};

export const fallbackCategoryEmoji = "🍽️";

export const menuEmptyHint: Record<Locale, string> = {
  de: "Versuchen Sie einen anderen Suchbegriff.",
  en: "Try a different search term.",
  vi: "Thử từ khóa khác.",
};
