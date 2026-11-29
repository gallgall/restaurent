import type { Locale } from "@/content/types";

export interface ContactCopy {
  title: string;
  lede: string;
  area: string;
  emailLabel: string;
  emailNote: string;
  phoneNote: string;
  hoursCaveat: string;
  mapTitle: string;
  mapBody: string;
  imageAlt: string;
  imageCaption: string;
  newWindow: string;
  reserveEyebrow: string;
}

/**
 * Page-specific prose for /kontakt. Shared labels come from the message
 * dictionaries. There is deliberately no email address yet (siteConfig.email
 * is null); the page points to the phone instead.
 */
export const contactCopy = {
  de: {
    title: "So erreichen Sie uns.",
    lede: "Rufen Sie an, kommen Sie vorbei oder reservieren Sie einen Tisch.",
    area: "Leipzig-Neulindenau",
    emailLabel: "E-Mail",
    emailNote:
      "Eine E-Mail-Adresse folgt in Kürze. Bis dahin erreichen Sie uns telefonisch.",
    phoneNote: "Für Reservierungen und Fragen.",
    hoursCaveat: "Vorläufige Zeiten – Feiertage können abweichen.",
    mapTitle: "Anfahrt & Karte",
    mapBody:
      "Karte und Anfahrt finden Sie auf der Besuch-Seite. Dort gibt es auch die Reservierungsanfrage.",
    imageAlt: "Gastraum eines Restaurants mit warmem Licht (Symbolbild)",
    imageCaption: "Symbolbild · Gastraum",
    newWindow: "öffnet in einem neuen Fenster",
    reserveEyebrow: "Reservierung",
  },
  en: {
    title: "How to reach us.",
    lede: "Call us, drop by, or reserve a table.",
    area: "Leipzig-Neulindenau",
    emailLabel: "Email",
    emailNote: "An email address is coming soon. Until then, please call us.",
    phoneNote: "For reservations and questions.",
    hoursCaveat: "Provisional hours – public holidays may differ.",
    mapTitle: "Directions & map",
    mapBody:
      "You can find the map and directions on the Visit page. The reservation request is there too.",
    imageAlt: "Restaurant dining room with warm light (stock image)",
    imageCaption: "Stock image · dining room",
    newWindow: "opens in a new window",
    reserveEyebrow: "Reservation",
  },
  vi: {
    title: "Cách liên hệ với chúng tôi.",
    lede: "Gọi điện, ghé qua hoặc đặt bàn.",
    area: "Leipzig-Neulindenau",
    emailLabel: "E-mail",
    emailNote:
      "Địa chỉ e-mail sẽ sớm được bổ sung. Trong thời gian này, vui lòng gọi điện cho chúng tôi.",
    phoneNote: "Dành cho đặt bàn và câu hỏi.",
    hoursCaveat: "Giờ tạm thời – ngày lễ có thể khác.",
    mapTitle: "Đường đi & bản đồ",
    mapBody:
      "Bản đồ và đường đi có ở trang Ghé thăm. Mẫu yêu cầu đặt bàn cũng ở đó.",
    imageAlt: "Không gian nhà hàng với ánh sáng ấm (ảnh minh họa)",
    imageCaption: "Ảnh minh họa · Không gian",
    newWindow: "mở trong cửa sổ mới",
    reserveEyebrow: "Đặt bàn",
  },
} satisfies Record<Locale, ContactCopy>;
