import type { Locale } from "@/content/types";

export interface AboutValue {
  title: string;
  body: string;
}

export interface AboutCopy {
  title: string;
  lede: string;
  provisional: string;
  storyEyebrow: string;
  storyTitle: string;
  storyParagraphs: readonly string[];
  storyImageAlt: string;
  storyImageCaption: string;
  ingredientsEyebrow: string;
  ingredientsTitle: string;
  ingredientsParagraphs: readonly string[];
  ingredientsImageAlt: string;
  ingredientsImageCaption: string;
  allergensNote: string;
  valuesEyebrow: string;
  valuesTitle: string;
  values: readonly AboutValue[];
  ctaEyebrow: string;
}

/**
 * Page-specific prose for /ueber-uns. Shared UI labels come from the message
 * dictionaries; this copy is provisional and must be replaced with the
 * operator's own story before launch. No family history, awards, years in
 * business or reviews are claimed here.
 */
export const aboutCopy = {
  de: {
    title: "Unsere Küche.",
    lede: "Sushi aus dem Herzen der Karte, vietnamesische Klassiker direkt daneben – mitten in Neulindenau.",
    provisional:
      "Vorläufiger Inhalt: Diese Seite wird vor dem Launch mit den Angaben des Betreibers vervollständigt.",
    storyEyebrow: "Die Idee",
    storyTitle: "Klare Aromen, frische Kräuter.",
    storyParagraphs: [
      "3S Sushi verbindet zwei Küchen: frisch gerolltes Sushi und vietnamesische Gerichte wie Phở, Bún Bò Nam Bộ und Sommerrollen. Der Schwerpunkt liegt auf Sushi – Maki, Nigiri, Inside-out-Rolls, Sashimi und Special Rolls.",
      "Dazu kommen Klassiker aus der vietnamesischen Küche: Suppen, Nudelsalate, Currys, Poke Bowls und Gerichte aus dem Wok. So findet am Tisch jeder etwas – ob sushi-first oder vietnamesisch.",
    ],
    storyImageAlt: "Gastraum eines Restaurants mit warmem Licht (Symbolbild)",
    storyImageCaption: "Symbolbild · Gastraum",
    ingredientsEyebrow: "Zutaten & Philosophie",
    ingredientsTitle: "Kräuter, Brühen, klare Aromen.",
    ingredientsParagraphs: [
      "Frische Kräuter, klare Brühen und abgestimmte Saucen prägen die vietnamesischen Gerichte. Limette, Koriander, Minze, Kokosmilch, Ingwer und Chili geben den Ton an.",
      "Beim Sushi zählen Reis, Nori, Fisch und Gemüse. Viele Gerichte gibt es in mehreren Varianten – mit Tofu, Hähnchen, Rind oder Garnelen.",
    ],
    ingredientsImageAlt: "Hände schneiden Gemüse auf einem Holztisch (Symbolbild)",
    ingredientsImageCaption: "Symbolbild · Vorbereitung in der Küche",
    allergensNote:
      "Allergene und Zusatzstoffe sind in der Speisekarte gekennzeichnet. Fehlt eine Angabe, nennen wir sie auf Anfrage.",
    valuesEyebrow: "Worauf wir achten",
    valuesTitle: "Drei Schwerpunkte.",
    values: [
      {
        title: "Sushi zuerst",
        body: "Maki, Nigiri, Inside-out-Rolls und Special Rolls bilden den Schwerpunkt der Karte.",
      },
      {
        title: "Kräuter & Brühen",
        body: "Frische Kräuter und klare Brühen geben den vietnamesischen Gerichten ihren Charakter.",
      },
      {
        title: "Viele Varianten",
        body: "Viele Gerichte gibt es mit Tofu, Hähnchen, Rind oder Garnelen – die Auswahl steht direkt am Gericht.",
      },
    ],
    ctaEyebrow: "Reservierung",
  },
  en: {
    title: "Our kitchen.",
    lede: "Sushi at the heart of the menu, Vietnamese classics right beside it – in the middle of Neulindenau.",
    provisional:
      "Provisional content: this page will be completed with the operator's details before launch.",
    storyEyebrow: "The idea",
    storyTitle: "Clear flavours, fresh herbs.",
    storyParagraphs: [
      "3S Sushi brings two kitchens together: freshly rolled sushi and Vietnamese dishes such as phở, bún bò nam bộ and summer rolls. Sushi leads the way – maki, nigiri, inside-out rolls, sashimi and special rolls.",
      "Vietnamese classics join them: soups, noodle salads, curries, poke bowls and wok dishes. There is something for every table – sushi-first or Vietnamese.",
    ],
    storyImageAlt: "Restaurant dining room with warm light (stock image)",
    storyImageCaption: "Stock image · dining room",
    ingredientsEyebrow: "Ingredients & approach",
    ingredientsTitle: "Herbs, broths, clear flavours.",
    ingredientsParagraphs: [
      "Fresh herbs, clear broths and balanced sauces shape the Vietnamese dishes. Lime, coriander, mint, coconut milk, ginger and chilli set the tone.",
      "With sushi, it comes down to rice, nori, fish and vegetables. Many dishes come in several variants – with tofu, chicken, beef or prawns.",
    ],
    ingredientsImageAlt: "Hands chopping vegetables on a wooden table (stock image)",
    ingredientsImageCaption: "Stock image · kitchen preparation",
    allergensNote:
      "Allergens and additives are marked in the menu. If a detail is missing, we will tell you on request.",
    valuesEyebrow: "What we focus on",
    valuesTitle: "Three priorities.",
    values: [
      {
        title: "Sushi first",
        body: "Maki, nigiri, inside-out rolls and special rolls are the focus of the menu.",
      },
      {
        title: "Herbs & broths",
        body: "Fresh herbs and clear broths give the Vietnamese dishes their character.",
      },
      {
        title: "Plenty of choice",
        body: "Many dishes come with tofu, chicken, beef or prawns – the choice sits right with the dish.",
      },
    ],
    ctaEyebrow: "Reservation",
  },
  vi: {
    title: "Căn bếp của chúng tôi.",
    lede: "Sushi là trọng tâm của thực đơn, món Việt ngay bên cạnh – ngay giữa Neulindenau.",
    provisional:
      "Nội dung tạm thời: trang này sẽ được hoàn thiện bằng thông tin của chủ quán trước khi ra mắt.",
    storyEyebrow: "Ý tưởng",
    storyTitle: "Hương vị rõ ràng, rau thơm tươi.",
    storyParagraphs: [
      "3S Sushi kết hợp hai nền ẩm thực: sushi cuộn tươi và các món Việt như phở, bún bò Nam Bộ, gỏi cuốn. Sushi là trọng tâm – maki, nigiri, inside-out, sashimi và special rolls.",
      "Bên cạnh là các món Việt quen thuộc: súp, bún trộn, cà ri, poke bowl và món xào. Cả bàn đều có lựa chọn – dù là sushi hay món Việt.",
    ],
    storyImageAlt: "Không gian nhà hàng với ánh sáng ấm (ảnh minh họa)",
    storyImageCaption: "Ảnh minh họa · Không gian",
    ingredientsEyebrow: "Nguyên liệu & triết lý",
    ingredientsTitle: "Rau thơm, nước dùng, hương vị rõ ràng.",
    ingredientsParagraphs: [
      "Rau thơm tươi, nước dùng trong và nước sốt cân vị tạo nên các món Việt. Chanh, ngò rí, bạc hà, nước cốt dừa, gừng và ớt góp phần làm nên hương vị.",
      "Với sushi, cốt lõi là cơm, rong biển, cá và rau củ. Nhiều món có nhiều lựa chọn – với đậu hũ, gà, bò hoặc tôm.",
    ],
    ingredientsImageAlt: "Đôi tay thái rau củ trên bàn gỗ (ảnh minh họa)",
    ingredientsImageCaption: "Ảnh minh họa · Sơ chế trong bếp",
    allergensNote:
      "Allergen và phụ gia được ghi trong thực đơn. Nếu thiếu thông tin, chúng tôi sẽ cho bạn biết khi bạn hỏi.",
    valuesEyebrow: "Chúng tôi chú trọng",
    valuesTitle: "Ba trọng tâm.",
    values: [
      {
        title: "Sushi là chính",
        body: "Maki, nigiri, inside-out và special rolls là trọng tâm của thực đơn.",
      },
      {
        title: "Rau thơm & nước dùng",
        body: "Rau thơm tươi và nước dùng trong tạo nên nét riêng của món Việt.",
      },
      {
        title: "Nhiều lựa chọn",
        body: "Nhiều món có đậu hũ, gà, bò hoặc tôm – lựa chọn ngay tại món.",
      },
    ],
    ctaEyebrow: "Đặt bàn",
  },
} satisfies Record<Locale, AboutCopy>;
