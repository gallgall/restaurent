import type { Locale } from "@/content/types";

export type SignatureId = "S13" | "S8" | "Sp1" | "U4";

interface UspItem {
  title: string;
  body: string;
}

interface GalleryImage {
  src: string;
  alt: string;
}

export interface HomeCopy {
  hero: {
    imageAlt: string;
    stickerTop: string;
    stickerBottom: string;
  };
  ticker: readonly string[];
  usp: {
    heading: string;
    items: UspItem[];
  };
  signature: {
    eyebrow: string;
    intro: string;
    priceNote: string;
    linkLabel: string;
    cardLinkLabel: string;
    cardLinkAria: string;
    imageBadge: string;
    imageNote: string;
    imageAlts: Record<SignatureId, string>;
  };
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    imageAlt: string;
    caption: string;
    linkLabel: string;
    stickerTop: string;
    stickerBottom: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    note: string;
    swipe: string;
    label: string;
    images: GalleryImage[];
  };
  visit: {
    eyebrow: string;
    hoursLink: string;
    reserveCta: string;
  };
}

/**
 * Page-specific prose for the home page. Shared labels and the hero headline
 * come from the message dictionaries; everything here is local to home.
 */
export const homeCopy = {
  de: {
    hero: {
      imageAlt:
        "Symbolbild: Vietnamesische Gerichte auf einem gedeckten Tisch mit frischen Kräutern",
      stickerTop: "Täglich",
      stickerBottom: "11–21",
    },
    ticker: [
      "Maki",
      "Nigiri",
      "Special Rolls",
      "Phở",
      "Bún Bò Nam Bộ",
      "Mango-Curry",
      "Frische Kräuter",
      "Lützner Str. 133",
    ],
    usp: {
      heading: "Was uns ausmacht",
      items: [
        { title: "Frisch gerollt", body: "Maki, Nigiri und Special Rolls." },
        { title: "Sushi & vietnamesisch", body: "Zwei Küchen, eine Karte." },
        { title: "Vor Ort", body: "Im Restaurant in Neulindenau." },
      ],
    },
    signature: {
      eyebrow: "Aus der Sushi-Karte",
      intro:
        "Vier Empfehlungen aus der Sushi-Karte – mit Preis und direktem Weg zur ganzen Karte.",
      priceNote: "Alle Preise inkl. MwSt.",
      linkLabel: "Ganze Karte ansehen",
      cardLinkLabel: "Zur Karte",
      cardLinkAria: "{name} – in der Speisekarte ansehen",
      imageBadge: "Symbolbild",
      imageNote: "Symbolbilder · werden durch eigene Fotos ersetzt.",
      imageAlts: {
        S13: "Symbolbild: Große Sushi-Platte mit verschiedenen Rollen und Nigiri",
        S8: "Symbolbild: Lachs-Nigiri mit Maki-Rollen auf dunklem Schiefer",
        Sp1: "Symbolbild: Nahaufnahme von Sushi-Rollen mit Lachs und Avocado",
        U4: "Symbolbild: Nigiri-Auswahl mit Garnelen und Lachs",
      },
    },
    story: {
      eyebrow: "Unsere Küche",
      heading: "Sushi und vietnamesische Küche, an einem Ort.",
      paragraphs: [
        "Im Mittelpunkt steht Sushi: Maki, Nigiri, Inside-Out-Rollen und Special Rolls, dazu Sushi-Menüs für den großen Hunger.",
        "Daneben stehen vietnamesische Klassiker – Phở, Bún Bò Nam Bộ, Currys und Gerichte aus dem Wok. So gibt es Sushi und vietnamesische Küche in einem Restaurant, mitten in Neulindenau.",
      ],
      imageAlt: "Symbolbild: Hände bereiten frisches Gemüse und Kräuter zu",
      caption: "Symbolbild · Küche und Zutaten",
      linkLabel: "Mehr über uns",
      stickerTop: "Frische",
      stickerBottom: "Kräuter",
    },
    gallery: {
      eyebrow: "Ein Vorgeschmack",
      heading: "Küche und Zutaten.",
      note: "Symbolbilder · Platzhalter für eigene Fotos.",
      swipe: "Wischen →",
      label: "Bildergalerie",
      images: [
        {
          src: "/images/gallery-1.jpg",
          alt: "Symbolbild: Gedämpfte Teigtaschen in Bambuskörben",
        },
        {
          src: "/images/gallery-2.jpg",
          alt: "Symbolbild: Salatschale mit Avocado und Gemüse",
        },
        {
          src: "/images/gallery-3.jpg",
          alt: "Symbolbild: Gewürze und Kräuter auf hellem Holz",
        },
        {
          src: "/images/gallery-4.jpg",
          alt: "Symbolbild: Gebratene Nudeln mit Garnelen",
        },
        {
          src: "/images/gallery-5.jpg",
          alt: "Symbolbild: Curry mit frischen Kräutern",
        },
        {
          src: "/images/gallery-6.jpg",
          alt: "Symbolbild: Koch beim Anrichten eines Gerichts",
        },
      ],
    },
    visit: {
      eyebrow: "Besuch",
      hoursLink: "Anfahrt & Öffnungszeiten",
      reserveCta: "Reservierung anfragen",
    },
  },
  en: {
    hero: {
      imageAlt:
        "Symbol image: Vietnamese dishes on a set table with fresh herbs",
      stickerTop: "Daily",
      stickerBottom: "11–21",
    },
    ticker: [
      "Maki",
      "Nigiri",
      "Special rolls",
      "Phở",
      "Bún Bò Nam Bộ",
      "Mango curry",
      "Fresh herbs",
      "Lützner Str. 133",
    ],
    usp: {
      heading: "What to expect",
      items: [
        { title: "Freshly rolled", body: "Maki, nigiri and special rolls." },
        { title: "Sushi & Vietnamese", body: "Two kitchens, one menu." },
        { title: "Dine-in", body: "Eat in at the restaurant in Neulindenau." },
      ],
    },
    signature: {
      eyebrow: "From the sushi menu",
      intro:
        "Four recommendations from the sushi menu – each with its price and a direct link to the full menu.",
      priceNote: "All prices include VAT.",
      linkLabel: "View the full menu",
      cardLinkLabel: "View menu",
      cardLinkAria: "{name} – view in the menu",
      imageBadge: "Symbol image",
      imageNote: "Symbol images · will be replaced with our own photos.",
      imageAlts: {
        S13: "Symbol image: large sushi platter with assorted rolls and nigiri",
        S8: "Symbol image: salmon nigiri with maki rolls on dark slate",
        Sp1: "Symbol image: close-up of sushi rolls with salmon and avocado",
        U4: "Symbol image: nigiri selection with prawn and salmon",
      },
    },
    story: {
      eyebrow: "Our kitchen",
      heading: "Sushi and Vietnamese cooking, in one place.",
      paragraphs: [
        "Sushi takes the lead: maki, nigiri, inside-out rolls and special rolls, plus sushi menus for a bigger appetite.",
        "Alongside them are Vietnamese classics – phở, bún bò nam bộ, curries and wok dishes. Sushi and Vietnamese food, together in one restaurant in Neulindenau.",
      ],
      imageAlt: "Symbol image: hands preparing fresh vegetables and herbs",
      caption: "Symbol image · kitchen and ingredients",
      linkLabel: "More about us",
      stickerTop: "Fresh",
      stickerBottom: "Herbs",
    },
    gallery: {
      eyebrow: "A taste",
      heading: "Kitchen and ingredients.",
      note: "Symbol images · placeholders for our own photos.",
      swipe: "Swipe →",
      label: "Image gallery",
      images: [
        {
          src: "/images/gallery-1.jpg",
          alt: "Symbol image: steamed dumplings in bamboo baskets",
        },
        {
          src: "/images/gallery-2.jpg",
          alt: "Symbol image: salad bowl with avocado and vegetables",
        },
        {
          src: "/images/gallery-3.jpg",
          alt: "Symbol image: spices and herbs on light wood",
        },
        {
          src: "/images/gallery-4.jpg",
          alt: "Symbol image: fried noodles with prawns",
        },
        {
          src: "/images/gallery-5.jpg",
          alt: "Symbol image: curry with fresh herbs",
        },
        {
          src: "/images/gallery-6.jpg",
          alt: "Symbol image: chef plating a dish",
        },
      ],
    },
    visit: {
      eyebrow: "Visit",
      hoursLink: "Directions & opening hours",
      reserveCta: "Request a reservation",
    },
  },
  vi: {
    hero: {
      imageAlt:
        "Hình minh họa: món ăn Việt trên bàn ăn cùng rau thơm tươi",
      stickerTop: "Hàng ngày",
      stickerBottom: "11–21",
    },
    ticker: [
      "Maki",
      "Nigiri",
      "Special rolls",
      "Phở",
      "Bún Bò Nam Bộ",
      "Cà ri xoài",
      "Rau thơm tươi",
      "Lützner Str. 133",
    ],
    usp: {
      heading: "Điều tạo nên 3S",
      items: [
        { title: "Cuộn tươi", body: "Maki, nigiri và special rolls." },
        { title: "Sushi & Việt", body: "Hai nền ẩm thực, một thực đơn." },
        { title: "Dùng tại quán", body: "Ăn tại nhà hàng ở Neulindenau." },
      ],
    },
    signature: {
      eyebrow: "Từ thực đơn sushi",
      intro:
        "Bốn gợi ý từ thực đơn sushi – kèm giá và đường dẫn đến toàn bộ thực đơn.",
      priceNote: "Tất cả giá đã bao gồm thuế VAT.",
      linkLabel: "Xem toàn bộ thực đơn",
      cardLinkLabel: "Xem thực đơn",
      cardLinkAria: "{name} – xem trong thực đơn",
      imageBadge: "Hình minh họa",
      imageNote: "Hình minh họa · sẽ thay bằng ảnh của quán.",
      imageAlts: {
        S13: "Hình minh họa: đĩa sushi lớn với nhiều loại cuộn và nigiri",
        S8: "Hình minh họa: nigiri cá hồi cùng maki trên đá đen",
        Sp1: "Hình minh họa: cận cảnh sushi cuộn cá hồi và bơ",
        U4: "Hình minh họa: các loại nigiri tôm và cá hồi",
      },
    },
    story: {
      eyebrow: "Nhà bếp của chúng tôi",
      heading: "Sushi và ẩm thực Việt, cùng một địa chỉ.",
      paragraphs: [
        "Sushi là trọng tâm: maki, nigiri, inside-out và special rolls, cùng các set sushi cho bữa ăn thịnh soạn.",
        "Bên cạnh đó là những món Việt quen thuộc – phở, bún bò Nam Bộ, cà ri và các món xào. Sushi và ẩm thực Việt cùng có mặt tại một nhà hàng ở Neulindenau.",
      ],
      imageAlt: "Hình minh họa: đôi tay chuẩn bị rau củ và rau thơm tươi",
      caption: "Hình minh họa · nhà bếp và nguyên liệu",
      linkLabel: "Tìm hiểu về chúng tôi",
      stickerTop: "Rau thơm",
      stickerBottom: "tươi",
    },
    gallery: {
      eyebrow: "Một chút hương vị",
      heading: "Nhà bếp và nguyên liệu.",
      note: "Hình minh họa · sẽ thay bằng ảnh của quán.",
      swipe: "Vuốt →",
      label: "Thư viện ảnh",
      images: [
        {
          src: "/images/gallery-1.jpg",
          alt: "Hình minh họa: bánh bao hấp trong xửng tre",
        },
        {
          src: "/images/gallery-2.jpg",
          alt: "Hình minh họa: bát salad với bơ và rau củ",
        },
        {
          src: "/images/gallery-3.jpg",
          alt: "Hình minh họa: gia vị và rau thơm trên nền gỗ sáng",
        },
        {
          src: "/images/gallery-4.jpg",
          alt: "Hình minh họa: mì xào tôm",
        },
        {
          src: "/images/gallery-5.jpg",
          alt: "Hình minh họa: món cà ri với rau thơm",
        },
        {
          src: "/images/gallery-6.jpg",
          alt: "Hình minh họa: đầu bếp trình bày món ăn",
        },
      ],
    },
    visit: {
      eyebrow: "Ghé thăm",
      hoursLink: "Đường đi & giờ mở cửa",
      reserveCta: "Gửi yêu cầu đặt bàn",
    },
  },
} satisfies Record<Locale, HomeCopy>;
