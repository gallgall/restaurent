import type { Locale } from "@/content/types";

export function resolveLocale(locale: string): Locale {
  return locale === "en" || locale === "vi" ? locale : "de";
}

export interface NoticeCopy {
  title: string;
  body: string;
}

export interface ImprintFieldCopy {
  label: string;
  value: string;
  note?: string;
  pending?: boolean;
}

export interface ImprintCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lede: string;
  notice?: NoticeCopy;
  authoritative: string;
  updated: string;
  fieldsHeading: string;
  fields: ImprintFieldCopy[];
  fieldsNote: string;
  disputeHeading: string;
  disputeBody: string[];
  sensitiveHeading: string;
  sensitiveBody: string;
  beforeLaunchHeading: string;
  beforeLaunchItems: string[];
}

export interface PrivacySectionCopy {
  heading: string;
  body: string;
}

export interface PrivacyCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lede: string;
  notice?: NoticeCopy;
  authoritative: string;
  updated: string;
  sectionsHeading: string;
  sections: PrivacySectionCopy[];
  beforeLaunchHeading: string;
  beforeLaunchItems: string[];
}

export interface AllergenCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lede: string;
  notice: NoticeCopy;
  authoritative: string;
  updated: string;
  intro: string[];
  allergensHeading: string;
  allergensIntro: string;
  additivesHeading: string;
  additivesIntro: string;
  codeColumn: string;
  meaningColumn: string;
  allergenCaption: string;
  additiveCaption: string;
  hiHeading: string;
  hiBody: string;
  sulfiteHeading: string;
  sulfiteBody: string;
  howToReadHeading: string;
  howToReadItems: string[];
  onRequestHeading: string;
  onRequestBody: string;
  crossHeading: string;
  crossBody: string;
  contactHeading: string;
  contactBody: string;
}

const updated = {
  de: "Stand: 05.12.2026",
  en: "As of 5 December 2026",
  vi: "Cập nhật: 05.12.2026",
} satisfies Record<Locale, string>;

const authoritative = {
  de: "Die deutsche Fassung ist rechtlich maßgeblich; Englisch und Vietnamesisch sind unverbindliche Übersetzungen.",
  en: "The German version is legally authoritative; the English and Vietnamese versions are non-binding translations.",
  vi: "Bản tiếng Đức là bản có hiệu lực pháp lý; bản tiếng Anh và tiếng Việt chỉ là bản dịch tham khảo, không ràng buộc.",
} satisfies Record<Locale, string>;

const eyebrow = {
  de: "Rechtliches",
  en: "Legal",
  vi: "Pháp lý",
} satisfies Record<Locale, string>;

export const imprintCopy: Record<Locale, ImprintCopy> = {
  de: {
    metaTitle: "Impressum – 3S Sushi Leipzig",
    metaDescription:
      "Impressum von 3S Sushi Leipzig – Anbieterkennzeichnung nach § 5 DDG und § 18 Abs. 2 MStV.",
    eyebrow: eyebrow.de,
    lede: "Pflichtangaben nach § 5 DDG und § 18 Abs. 2 MStV.",
    authoritative: authoritative.de,
    updated: updated.de,
    fieldsHeading: "Anbieterkennzeichnung",
    fields: [
      {
        label: "Name und Rechtsform",
        value:
          "Duc Thinh Nguyen, Einzelunternehmen, Geschäftsbezeichnung „3S Sushi“",
      },
      {
        label: "Anschrift",
        value: "Lützner Straße 133 -rechts-, 04179 Leipzig, Deutschland",
      },
      {
        label: "Telefon",
        value: "0341 24706728",
      },
      {
        label: "E-Mail",
        value: "info@3ssushi.de",
      },
      {
        label: "Vertreten durch",
        value: "Duc Thinh Nguyen",
      },
      {
        label: "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)",
        value:
          "Duc Thinh Nguyen, Lützner Straße 133 -rechts-, 04179 Leipzig",
      },
    ],
    fieldsNote:
      "Ein Handelsregistereintrag und eine USt-IdNr. liegen nicht vor und werden daher nicht angegeben.",
    disputeHeading: "Verbraucherstreitbeilegung",
    disputeBody: [
      "Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      "Die frühere EU-Plattform zur Online-Streitbeilegung (OS-Plattform) wurde am 20.07.2025 eingestellt. Ein Link dorthin entfällt.",
    ],
    sensitiveHeading: "Keine sensiblen Daten",
    sensitiveBody:
      "Auf dieser Seite werden keine privaten Dokumente oder sensiblen Daten veröffentlicht: keine Ausweis- oder Passnummern, Geburtsdaten, Bankverbindungen, Steuernummern, Unterschriften oder privaten Kontaktdaten.",
    beforeLaunchHeading: "",
    beforeLaunchItems: [],
  },
  en: {
    metaTitle: "Legal notice – 3S Sushi Leipzig",
    metaDescription:
      "Legal notice for 3S Sushi Leipzig – provider information under § 5 DDG and § 18 (2) MStV.",
    eyebrow: eyebrow.en,
    lede: "Mandatory information under § 5 DDG and § 18 (2) MStV.",
    authoritative: authoritative.en,
    updated: updated.en,
    fieldsHeading: "Provider information",
    fields: [
      {
        label: "Name and legal form",
        value:
          "Duc Thinh Nguyen, sole proprietorship, business name “3S Sushi”",
      },
      {
        label: "Address",
        value: "Lützner Straße 133 -rechts-, 04179 Leipzig, Germany",
      },
      {
        label: "Phone",
        value: "0341 24706728",
      },
      {
        label: "Email",
        value: "info@3ssushi.de",
      },
      {
        label: "Represented by",
        value: "Duc Thinh Nguyen",
      },
      {
        label: "Responsible for content (§ 18 (2) MStV)",
        value:
          "Duc Thinh Nguyen, Lützner Straße 133 -rechts-, 04179 Leipzig",
      },
    ],
    fieldsNote:
      "There is no commercial register entry and no VAT ID, so they are not stated.",
    disputeHeading: "Consumer dispute resolution",
    disputeBody: [
      "We are neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board.",
      "The former EU online dispute resolution platform (ODR platform) was discontinued on 20 July 2025. No link to it is provided.",
    ],
    sensitiveHeading: "No sensitive data",
    sensitiveBody:
      "This page publishes no private documents or sensitive data: no identity card or passport numbers, dates of birth, bank details, tax numbers, signatures or private contact details.",
    beforeLaunchHeading: "",
    beforeLaunchItems: [],
  },
  vi: {
    metaTitle: "Thông tin pháp lý – 3S Sushi Leipzig",
    metaDescription:
      "Thông tin pháp lý của 3S Sushi Leipzig – thông tin nhà cung cấp theo § 5 DDG và § 18 khoản 2 MStV.",
    eyebrow: eyebrow.vi,
    lede: "Thông tin bắt buộc theo § 5 DDG và § 18 khoản 2 MStV.",
    authoritative: authoritative.vi,
    updated: updated.vi,
    fieldsHeading: "Thông tin nhà cung cấp",
    fields: [
      {
        label: "Tên và hình thức pháp lý",
        value:
          "Duc Thinh Nguyen, hộ kinh doanh cá nhân (Einzelunternehmen), tên thương mại “3S Sushi”",
      },
      {
        label: "Địa chỉ",
        value: "Lützner Straße 133 -rechts-, 04179 Leipzig, Đức",
      },
      {
        label: "Điện thoại",
        value: "0341 24706728",
      },
      {
        label: "E-Mail",
        value: "info@3ssushi.de",
      },
      {
        label: "Người đại diện",
        value: "Duc Thinh Nguyen",
      },
      {
        label: "Chịu trách nhiệm nội dung (§ 18 khoản 2 MStV)",
        value:
          "Duc Thinh Nguyen, Lützner Straße 133 -rechts-, 04179 Leipzig",
      },
    ],
    fieldsNote:
      "Không có đăng ký Handelsregister và không có USt-IdNr., nên không ghi.",
    disputeHeading: "Giải quyết tranh chấp với người tiêu dùng",
    disputeBody: [
      "Chúng tôi không có nghĩa vụ và không sẵn sàng tham gia thủ tục giải quyết tranh chấp tại cơ quan hòa giải người tiêu dùng.",
      "Nền tảng giải quyết tranh chấp trực tuyến của EU (OS-Plattform) trước đây đã ngừng hoạt động từ ngày 20.07.2025; không còn liên kết tới nền tảng này.",
    ],
    sensitiveHeading: "Không có dữ liệu nhạy cảm",
    sensitiveBody:
      "Trang này không công bố giấy tờ cá nhân hay dữ liệu nhạy cảm: không số CMND/CCCD/hộ chiếu, ngày sinh, tài khoản ngân hàng, mã số thuế, chữ ký hoặc thông tin liên hệ cá nhân.",
    beforeLaunchHeading: "",
    beforeLaunchItems: [],
  },
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  de: {
    metaTitle: "Datenschutz – 3S Sushi Leipzig",
    metaDescription:
      "Datenschutzerklärung von 3S Sushi Leipzig – Informationen nach Art. 13 DSGVO und § 25 TDDDG.",
    eyebrow: eyebrow.de,
    lede: "Informationen nach Art. 13 DSGVO und § 25 TDDDG.",
    authoritative: authoritative.de,
    updated: updated.de,
    sectionsHeading: "Verarbeitungen im Überblick",
    sections: [
      {
        heading: "Verantwortlicher",
        body: "Verantwortlich für die Datenverarbeitung ist Duc Thinh Nguyen, Einzelunternehmen, Lützner Straße 133 -rechts-, 04179 Leipzig, Deutschland. E-Mail: info@3ssushi.de. Telefon: 0341 24706728.",
      },
      {
        heading: "Datenschutzbeauftragter",
        body: "Ein Datenschutzbeauftragter ist nicht bestellt.",
      },
      {
        heading: "Hosting und Server-Logfiles (DigitalOcean)",
        body: "Die Website wird bei DigitalOcean, LLC (USA) im Rechenzentrum Frankfurt gehostet. Beim Aufruf werden IP-Adresse, Zeitpunkt, aufgerufene URL, User-Agent und Referrer in Server-Logfiles verarbeitet. Zweck: Bereitstellung und Sicherheit des Angebots; Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Die Logs werden nach spätestens 30 Tagen gelöscht. Mit DigitalOcean besteht ein AVV/DPA; Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework und/oder Standardvertragsklauseln (SCC).",
      },
      {
        heading: "Cloudflare CDN/DNS/Proxy",
        body: "Cloudflare, Inc. (USA) wird für DNS, CDN und Proxy eingesetzt. Dabei werden IP-Adresse, Request-Metadaten und Sicherheits-Logs verarbeitet. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Mit Cloudflare besteht ein AVV/DPA; Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework und/oder Standardvertragsklauseln (SCC). Die Speicherdauer richtet sich nach der Cloudflare-Konfiguration.",
      },
      {
        heading: "Reservierungsanfrage",
        body: "Über das Formular werden Name, Telefon, E-Mail, Datum, Uhrzeit, Personenzahl und Anmerkung verarbeitet, um die Anfrage zu bearbeiten und zu beantworten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO. Es gibt keine Datenbank; die Anfrage wird per E-Mail versendet. Zur Spam-Abwehr wird die IP-Adresse für höchstens 10 Minuten im Arbeitsspeicher verarbeitet. Die E-Mail wird nach spätestens 6 Monaten gelöscht, es sei denn, gesetzliche Aufbewahrungspflichten oder die Geltendmachung/Verteidigung von Rechtsansprüchen stehen entgegen.",
      },
      {
        heading: "E-Mail-Versand (Resend)",
        body: "Für den Versand der Reservierungs-E-Mail wird Plus Five Five, Inc. (Resend, USA) als Auftragsverarbeiter eingesetzt. Die Formulardaten werden dabei an Resend übermittelt. Mit Resend besteht ein AVV/DPA; Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework und/oder Standardvertragsklauseln (SCC).",
      },
      {
        heading: "E-Mail-Postfach (GoDaddy)",
        body: "Das E-Mail-Postfach für Reservierungen wird bei GoDaddy.com, LLC (USA) betrieben. Dort werden die Reservierungs-E-Mails mit Name, Telefon, E-Mail, Datum, Uhrzeit, Personenzahl und Anmerkung gespeichert. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO. Mit GoDaddy besteht ein AVV/DPA; Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework und/oder Standardvertragsklauseln (SCC). Die E-Mails werden nach spätestens 6 Monaten gelöscht; GoDaddy kann gelöschte E-Mails für begrenzte Zeit in Sicherungskopien aufbewahren.",
      },
      {
        heading: "Webanalyse (Cloudflare Web Analytics)",
        body: "Es wird Cloudflare Web Analytics ohne Cookies eingesetzt. Die Auswertung erfolgt aggregiert und ohne personenbezogene Profile. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Mit Cloudflare besteht ein AVV/DPA.",
      },
      {
        heading: "OpenStreetMap (Karte auf Klick)",
        body: "Die Karte wird erst nach einem Klick geladen. Vor dem Klick werden keine Daten an OpenStreetMap übertragen. Nach dem Klick kann die IP-Adresse an die OpenStreetMap Foundation (UK) übermittelt werden; es gelten deren Datenschutzhinweise unter https://osmfoundation.org/wiki/Privacy_Policy. Rechtsgrundlage: Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.",
      },
      {
        heading: "Cookies und localStorage",
        body: "Es werden keine Tracking-Cookies eingesetzt. Die Sprache steckt in der URL; localStorage speichert nur das Theme. Technisch notwendige Sicherheits-Cookies von Cloudflare, falls eingesetzt, dienen der Abwehr von Angriffen und werden nicht zur Analyse genutzt. Ein Cookie-Banner ist daher nicht erforderlich.",
      },
      {
        heading: "Ihre Rechte",
        body: "Sie haben nach Art. 15–21 DSGVO Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Wenden Sie sich dazu an info@3ssushi.de. Sie können sich außerdem bei der Sächsischen Datenschutz- und Transparenzbeauftragten (SDTB), Maternistraße 17, 01067 Dresden, post@sdtb.sachsen.de, beschweren.",
      },
      {
        heading: "Speicherdauer",
        body: "Server-Logfiles: 30 Tage. Reservierungs-E-Mails: 6 Monate. Cloudflare Web Analytics und Cloudflare-Proxy-Logs: gemäß Cloudflare-Konfiguration und AVV. OpenStreetMap: gemäß den Datenschutzhinweisen von OpenStreetMap. Theme-Einstellung: bis zur Löschung durch den Nutzer. Backups sind derzeit nicht aktiv.",
      },
      {
        heading: "Drittlandübermittlung",
        body: "Daten werden an DigitalOcean, Cloudflare, Resend und GoDaddy in die USA übermittelt. Die Übermittlung stützt sich auf das EU-US Data Privacy Framework und/oder die Standardvertragsklauseln (SCC).",
      },
    ],
    beforeLaunchHeading: "",
    beforeLaunchItems: [],
  },
  en: {
    metaTitle: "Privacy – 3S Sushi Leipzig",
    metaDescription:
      "Privacy notice for 3S Sushi Leipzig – information under Art. 13 GDPR and § 25 TDDDG.",
    eyebrow: eyebrow.en,
    lede: "Information under Art. 13 GDPR and § 25 TDDDG.",
    authoritative: authoritative.en,
    updated: updated.en,
    sectionsHeading: "Processing at a glance",
    sections: [
      {
        heading: "Controller",
        body: "The controller for data processing is Duc Thinh Nguyen, sole proprietorship, Lützner Straße 133 -rechts-, 04179 Leipzig, Germany. Email: info@3ssushi.de. Phone: 0341 24706728.",
      },
      {
        heading: "Data protection officer",
        body: "No data protection officer has been appointed.",
      },
      {
        heading: "Hosting and server log files (DigitalOcean)",
        body: "The website is hosted by DigitalOcean, LLC (USA) in the Frankfurt data centre. When the site is accessed, server log files process the IP address, time, requested URL, user agent and referrer. Purpose: providing and securing the service; legal basis: Art. 6 (1) (f) GDPR. Logs are deleted after no more than 30 days. A DPA is in place with DigitalOcean; transfers to the USA rely on the EU-US Data Privacy Framework and/or Standard Contractual Clauses (SCC).",
      },
      {
        heading: "Cloudflare CDN/DNS/proxy",
        body: "Cloudflare, Inc. (USA) is used for DNS, CDN and proxy. This processes IP addresses, request metadata and security logs. Legal basis: Art. 6 (1) (f) GDPR. A DPA is in place with Cloudflare; transfers to the USA rely on the EU-US Data Privacy Framework and/or Standard Contractual Clauses (SCC). Retention follows the Cloudflare configuration.",
      },
      {
        heading: "Reservation request",
        body: "The form processes name, phone, email, date, time, party size and notes to handle and answer the request. Legal basis: Art. 6 (1) (b) and (f) GDPR. There is no database; the request is sent by email. To prevent spam, the IP address is processed in memory for no more than 10 minutes. The email is deleted after no more than 6 months unless statutory retention obligations or the establishment, exercise or defence of legal claims require otherwise.",
      },
      {
        heading: "Email delivery (Resend)",
        body: "Plus Five Five, Inc. (Resend, USA) is used as a processor to send the reservation email. The form data is transmitted to Resend. A DPA is in place with Resend; transfers to the USA rely on the EU-US Data Privacy Framework and/or Standard Contractual Clauses (SCC).",
      },
      {
        heading: "Email mailbox (GoDaddy)",
        body: "The reservation email mailbox is operated by GoDaddy.com, LLC (USA). Reservation emails with name, phone, email, date, time, party size and notes are stored there. Legal basis: Art. 6 (1) (b) and (f) GDPR. A DPA is in place with GoDaddy; transfers to the USA rely on the EU-US Data Privacy Framework and/or Standard Contractual Clauses (SCC). Emails are deleted after no more than 6 months; GoDaddy may retain deleted emails in backups for a limited period.",
      },
      {
        heading: "Web analytics (Cloudflare Web Analytics)",
        body: "Cloudflare Web Analytics is used without cookies. Evaluations are aggregated and do not create personal profiles. Legal basis: Art. 6 (1) (f) GDPR. A DPA is in place with Cloudflare.",
      },
      {
        heading: "OpenStreetMap (click-to-load map)",
        body: "The map loads only after a click. No data is transmitted to OpenStreetMap before the click. After the click, the IP address may be transmitted to the OpenStreetMap Foundation (UK); its privacy notice at https://osmfoundation.org/wiki/Privacy_Policy applies. Legal basis: consent under Art. 6 (1) (a) GDPR.",
      },
      {
        heading: "Cookies and localStorage",
        body: "No tracking cookies are used. The language is in the URL; localStorage stores only the theme. Technically necessary security cookies from Cloudflare, if used, serve to defend against attacks and are not used for analysis. A cookie banner is therefore not required.",
      },
      {
        heading: "Your rights",
        body: "Under Art. 15–21 GDPR you have rights of access, rectification, erasure, restriction, data portability and objection. Please contact info@3ssushi.de. You may also complain to the Saxon Data Protection and Transparency Commissioner (SDTB), Maternistraße 17, 01067 Dresden, post@sdtb.sachsen.de.",
      },
      {
        heading: "Retention period",
        body: "Server logs: 30 days. Reservation emails: 6 months. Cloudflare Web Analytics and Cloudflare proxy logs: according to the Cloudflare configuration and DPA. OpenStreetMap: according to OpenStreetMap's privacy notice. Theme setting: until deleted by the user. No backups are currently active.",
      },
      {
        heading: "International transfers",
        body: "Data is transferred to DigitalOcean, Cloudflare, Resend and GoDaddy in the USA. The transfer relies on the EU-US Data Privacy Framework and/or Standard Contractual Clauses (SCC).",
      },
    ],
    beforeLaunchHeading: "",
    beforeLaunchItems: [],
  },
  vi: {
    metaTitle: "Quyền riêng tư – 3S Sushi Leipzig",
    metaDescription:
      "Chính sách dữ liệu của 3S Sushi Leipzig – thông tin theo Art. 13 DSGVO và § 25 TDDDG.",
    eyebrow: eyebrow.vi,
    lede: "Thông tin theo Art. 13 DSGVO và § 25 TDDDG.",
    authoritative: authoritative.vi,
    updated: updated.vi,
    sectionsHeading: "Tổng quan về xử lý dữ liệu",
    sections: [
      {
        heading: "Người kiểm soát dữ liệu",
        body: "Người kiểm soát dữ liệu là Duc Thinh Nguyen, hộ kinh doanh cá nhân, Lützner Straße 133 -rechts-, 04179 Leipzig, Đức. Email: info@3ssushi.de. Điện thoại: 0341 24706728.",
      },
      {
        heading: "Cán bộ bảo vệ dữ liệu",
        body: "Không bổ nhiệm cán bộ bảo vệ dữ liệu.",
      },
      {
        heading: "Lưu trữ và nhật ký máy chủ (DigitalOcean)",
        body: "Website được lưu trữ tại DigitalOcean, LLC (Mỹ) ở trung tâm dữ liệu Frankfurt. Khi truy cập, nhật ký máy chủ ghi lại địa chỉ IP, thời điểm, URL, user agent và referrer. Mục đích: vận hành và bảo mật dịch vụ; cơ sở pháp lý: Art. 6 khoản 1 lit. f DSGVO. Log được xóa sau tối đa 30 ngày. Có AVV/DPA với DigitalOcean; chuyển dữ liệu sang Mỹ dựa trên EU-US Data Privacy Framework và/hoặc Standard Contractual Clauses (SCC).",
      },
      {
        heading: "Cloudflare CDN/DNS/Proxy",
        body: "Cloudflare, Inc. (Mỹ) được dùng cho DNS, CDN và proxy. Địa chỉ IP, metadata yêu cầu và nhật ký bảo mật được xử lý. Cơ sở pháp lý: Art. 6 khoản 1 lit. f DSGVO. Có AVV/DPA với Cloudflare; chuyển dữ liệu sang Mỹ dựa trên EU-US Data Privacy Framework và/hoặc SCC. Thời gian lưu theo cấu hình Cloudflare.",
      },
      {
        heading: "Yêu cầu đặt bàn",
        body: "Biểu mẫu xử lý họ tên, điện thoại, email, ngày, giờ, số khách và ghi chú để tiếp nhận và phản hồi yêu cầu. Cơ sở pháp lý: Art. 6 khoản 1 lit. b và f DSGVO. Không có cơ sở dữ liệu; yêu cầu được gửi qua email. Để chống spam, địa chỉ IP được xử lý trong bộ nhớ tối đa 10 phút. Email được xóa sau tối đa 6 tháng, trừ khi có nghĩa vụ lưu trữ pháp lý hoặc việc thực hiện/bảo vệ quyền lợi pháp lý yêu cầu khác.",
      },
      {
        heading: "Gửi email (Resend)",
        body: "Plus Five Five, Inc. (Resend, Mỹ) được dùng làm bên xử lý để gửi email đặt bàn; dữ liệu biểu mẫu được chuyển cho Resend. Có AVV/DPA với Resend; chuyển dữ liệu sang Mỹ dựa trên EU-US Data Privacy Framework và/hoặc SCC.",
      },
      {
        heading: "Hộp thư email (GoDaddy)",
        body: "Hộp thư email nhận yêu cầu đặt bàn được vận hành bởi GoDaddy.com, LLC (Mỹ). Email đặt bàn với họ tên, điện thoại, email, ngày, giờ, số khách và ghi chú được lưu tại đó. Cơ sở pháp lý: Art. 6 khoản 1 lit. b và f DSGVO. Có AVV/DPA với GoDaddy; chuyển dữ liệu sang Mỹ dựa trên EU-US Data Privacy Framework và/hoặc SCC. Email được xóa sau tối đa 6 tháng; GoDaddy có thể lưu email đã xóa trong bản sao lưu trong thời gian giới hạn.",
      },
      {
        heading: "Phân tích web (Cloudflare Web Analytics)",
        body: "Dùng Cloudflare Web Analytics không cookie. Dữ liệu được tổng hợp, không tạo hồ sơ cá nhân. Cơ sở pháp lý: Art. 6 khoản 1 lit. f DSGVO. Có AVV/DPA với Cloudflare.",
      },
      {
        heading: "OpenStreetMap (bản đồ tải khi bấm)",
        body: "Bản đồ chỉ tải sau khi người dùng bấm. Trước đó không có dữ liệu nào được gửi tới OpenStreetMap. Sau khi bấm, địa chỉ IP có thể được gửi tới OpenStreetMap Foundation (Anh); áp dụng chính sách dữ liệu tại https://osmfoundation.org/wiki/Privacy_Policy. Cơ sở pháp lý: sự đồng ý theo Art. 6 khoản 1 lit. a DSGVO.",
      },
      {
        heading: "Cookie và localStorage",
        body: "Không dùng cookie theo dõi. Ngôn ngữ nằm trong URL; localStorage chỉ lưu giao diện. Cookie bảo mật kỹ thuật cần thiết của Cloudflare, nếu có, dùng để chống tấn công và không dùng để phân tích. Do đó không cần banner cookie.",
      },
      {
        heading: "Quyền của bạn",
        body: "Bạn có các quyền theo Art. 15–21 DSGVO: xem, sửa, xóa, hạn chế xử lý, chuyển dữ liệu và phản đối. Vui lòng liên hệ info@3ssushi.de. Bạn cũng có thể khiếu nại tới Sächsische Datenschutz- und Transparenzbeauftragte (SDTB), Maternistraße 17, 01067 Dresden, post@sdtb.sachsen.de.",
      },
      {
        heading: "Thời hạn lưu",
        body: "Nhật ký máy chủ: 30 ngày. Email đặt bàn: 6 tháng. Cloudflare Web Analytics và log proxy Cloudflare: theo cấu hình Cloudflare và AVV. OpenStreetMap: theo chính sách dữ liệu của OpenStreetMap. Cài đặt giao diện: đến khi người dùng xóa. Hiện không bật backup.",
      },
      {
        heading: "Chuyển dữ liệu quốc tế",
        body: "Dữ liệu được chuyển tới DigitalOcean, Cloudflare, Resend và GoDaddy tại Mỹ. Việc chuyển dữ liệu dựa trên EU-US Data Privacy Framework và/hoặc Standard Contractual Clauses (SCC).",
      },
    ],
    beforeLaunchHeading: "",
    beforeLaunchItems: [],
  },
};

export const allergenCopy: Record<Locale, AllergenCopy> = {
  de: {
    metaTitle: "Allergene & Zusatzstoffe – 3S Sushi Leipzig",
    metaDescription:
      "Allergen- und Zusatzstoff-Legende von 3S Sushi Leipzig: 14 Allergene A–N, Zusatzstoffe 1–13 und Hinweise zu H/I und Sulfiten.",
    eyebrow: "Informationen",
    lede: "Die Allergen- und Zusatzstoff-Legende aus unserer Speisekarte – damit Sie vor dem Bestellen wissen, was Sie fragen können.",
    notice: {
      title: "Hinweis zu Allergenen",
      body: "Die Allergen- und Zusatzstoffangaben werden laufend geprüft. Verbindliche Auskünfte zu einzelnen Gerichten erhalten Sie bei unserem Personal. Bei einer Allergie sprechen Sie uns bitte vor der Bestellung an.",
    },
    authoritative:
      "Die deutsche Druckvorlage ist maßgeblich; Englisch und Vietnamesisch sind Übersetzungen.",
    updated: updated.de,
    intro: [
      "In der EU sind 14 Allergene kennzeichnungspflichtig (Verordnung (EU) Nr. 1169/2011, LMIV; ergänzend LMIDV). Auf unserer Speisekarte stehen Buchstaben und Zahlen hinter den Gerichten. Buchstaben stehen für Allergene, Zahlen für Zusatzstoffe.",
      "Diese Seite erklärt die verwendete Legende. Sie ersetzt keine individuelle Beratung: Wenn Sie eine Allergie oder Unverträglichkeit haben, sprechen Sie uns bitte vor der Bestellung an.",
    ],
    allergensHeading: "Allergene (A–N)",
    allergensIntro:
      "Die Buchstaben A bis N stehen für die folgenden Allergene.",
    additivesHeading: "Zusatzstoffe (1–13)",
    additivesIntro:
      "Die Zahlen 1 bis 13 stehen für die folgenden Zusatzstoffe.",
    codeColumn: "Code",
    meaningColumn: "Bedeutung",
    allergenCaption: "Allergen-Legende A bis N",
    additiveCaption: "Zusatzstoff-Legende 1 bis 13",
    hiHeading: "Hinweis zu H und I",
    hiBody:
      "In der vorliegenden Legende stehen H und I beide für „Schalenfrüchte“. Wir ändern die Bedeutung nicht eigenmächtig; die Zuordnung wird mit Küche und Druckerei abgestimmt. Bitte fragen Sie bei Unsicherheit unser Personal.",
    sulfiteHeading: "Hinweis zu Sulfiten (12)",
    sulfiteBody:
      "Sulfite sind in der Legende als Zusatzstoff 12 geführt. Nach LMIV gehören Sulfite zu den kennzeichnungspflichtigen Allergenen. Die Darstellung wird rechtlich geprüft; bitte fragen Sie unser Personal nach der aktuellen Information.",
    howToReadHeading: "So lesen Sie die Angaben",
    howToReadItems: [
      "Buchstaben bezeichnen Allergene, Zahlen bezeichnen Zusatzstoffe.",
      "Steht hinter einem Gericht kein Code, bedeutet das nicht automatisch, dass es keine Allergene enthält.",
      "Bei Gerichten mit Varianten (etwa Tofu, Hähnchen oder Garnelen) können die Codes je Variante abweichen. Maßgeblich ist die gewählte Variante.",
    ],
    onRequestHeading: "„Allergene auf Anfrage“",
    onRequestBody:
      "Für Gerichte ohne hinterlegte Codes zeigen wir bewusst nicht „keine Allergene“, sondern „Allergene auf Anfrage“ – auf der Speisekarte und im Gespräch. Bitte fragen Sie unser Personal nach den konkreten Angaben.",
    crossHeading: "Kreuzkontamination",
    crossBody:
      "Trotz sorgfältiger Zubereitung können in der Küche Spuren von Allergenen entstehen, zum Beispiel durch gemeinsame Pfannen, Öl, Messer und Schneidebretter mit Fisch, Krustentieren, Erdnüssen, Gluten und Sesam. Bei einer Allergie sprechen Sie uns bitte vor der Bestellung an.",
    contactHeading: "Fragen zu Allergenen?",
    contactBody: "Sprechen Sie unser Personal an oder rufen Sie uns an:",
  },
  en: {
    metaTitle: "Allergens & additives – 3S Sushi Leipzig",
    metaDescription:
      "Allergen and additive legend for 3S Sushi Leipzig: 14 allergens A–N, additives 1–13 and notes on H/I and sulphites.",
    eyebrow: "Information",
    lede: "The allergen and additive legend from our menu – so you know what to ask before ordering.",
    notice: {
      title: "Allergen information",
      body: "The allergen and additive information is reviewed on an ongoing basis. Binding information about individual dishes is available from our staff. If you have an allergy, please speak to us before ordering.",
    },
    authoritative:
      "The German printed menu is authoritative; English and Vietnamese are translations.",
    updated: updated.en,
    intro: [
      "In the EU, 14 allergens must be declared (Regulation (EU) No 1169/2011, LMIV; supplemented by LMIDV). Our menu shows letters and numbers next to the dishes. Letters stand for allergens, numbers for additives.",
      "This page explains the legend we use. It does not replace individual advice: if you have an allergy or intolerance, please speak to us before ordering.",
    ],
    allergensHeading: "Allergens (A–N)",
    allergensIntro: "The letters A to N stand for the following allergens.",
    additivesHeading: "Additives (1–13)",
    additivesIntro: "The numbers 1 to 13 stand for the following additives.",
    codeColumn: "Code",
    meaningColumn: "Meaning",
    allergenCaption: "Allergen legend A to N",
    additiveCaption: "Additive legend 1 to 13",
    hiHeading: "Note on H and I",
    hiBody:
      "In the current legend, both H and I stand for “tree nuts”. We do not change the meaning on our own; the assignment is being clarified with the kitchen and printer. If you are unsure, please ask our staff.",
    sulfiteHeading: "Note on sulphites (12)",
    sulfiteBody:
      "Sulphites are listed as additive 12 in the legend. Under the LMIV, sulphites are among the allergens that must be declared. The presentation is subject to legal review; please ask our staff for the current information.",
    howToReadHeading: "How to read the codes",
    howToReadItems: [
      "Letters indicate allergens, numbers indicate additives.",
      "A dish without a code does not automatically mean that it contains no allergens.",
      "For dishes with variants (such as tofu, chicken or prawns), the codes may differ by variant. The selected variant is decisive.",
    ],
    onRequestHeading: "“Allergens on request”",
    onRequestBody:
      "For dishes without stored codes we deliberately show “allergens on request” rather than “no allergens” – on the menu and in person. Please ask our staff for the specific information.",
    crossHeading: "Cross-contamination",
    crossBody:
      "Despite careful preparation, traces of allergens may occur in the kitchen, for example through shared pans, oil, knives and cutting boards with fish, crustaceans, peanuts, gluten and sesame. If you have an allergy, please speak to us before ordering.",
    contactHeading: "Questions about allergens?",
    contactBody: "Speak to our staff or call us:",
  },
  vi: {
    metaTitle: "Allergen & phụ gia – 3S Sushi Leipzig",
    metaDescription:
      "Bảng chú thích allergen và phụ gia của 3S Sushi Leipzig: 14 allergen A–N, phụ gia 1–13 và lưu ý về H/I cùng sulfite.",
    eyebrow: "Thông tin",
    lede: "Bảng chú thích allergen và phụ gia trong thực đơn – để bạn biết cần hỏi gì trước khi gọi món.",
    notice: {
      title: "Lưu ý về allergen",
      body: "Thông tin allergen và phụ gia được kiểm tra thường xuyên. Thông tin có hiệu lực cho từng món do nhân viên cung cấp. Nếu bạn bị dị ứng, vui lòng trao đổi với chúng tôi trước khi gọi món.",
    },
    authoritative:
      "Bản in tiếng Đức là bản gốc có hiệu lực; tiếng Anh và tiếng Việt là bản dịch.",
    updated: updated.vi,
    intro: [
      "Tại EU có 14 allergen phải công bố (Quy định (EU) số 1169/2011 – LMIV; bổ sung LMIDV). Trên thực đơn, sau mỗi món có thể có chữ cái và chữ số: chữ cái là allergen, chữ số là phụ gia.",
      "Trang này giải thích bảng chú thích đang dùng. Trang không thay thế tư vấn cá nhân: nếu bạn có dị ứng hoặc không dung nạp, vui lòng trao đổi với chúng tôi trước khi gọi món.",
    ],
    allergensHeading: "Allergen (A–N)",
    allergensIntro: "Các chữ cái từ A đến N tương ứng với các allergen sau.",
    additivesHeading: "Phụ gia (1–13)",
    additivesIntro: "Các chữ số từ 1 đến 13 tương ứng với các phụ gia sau.",
    codeColumn: "Mã",
    meaningColumn: "Ý nghĩa",
    allergenCaption: "Bảng allergen A đến N",
    additiveCaption: "Bảng phụ gia 1 đến 13",
    hiHeading: "Lưu ý về H và I",
    hiBody:
      "Trong bảng chú thích hiện tại, H và I đều ghi “Schalenfrüchte” (các loại hạt). Chúng tôi không tự ý đổi nghĩa; việc xác nhận đang được thực hiện với bếp và nhà in. Nếu không chắc, vui lòng hỏi nhân viên.",
    sulfiteHeading: "Lưu ý về sulfite (12)",
    sulfiteBody:
      "Sulfite được ghi trong bảng phụ gia là số 12. Tuy nhiên theo LMIV, sulfite thuộc các allergen phải công bố. Cách trình bày đang được rà soát pháp lý; vui lòng hỏi nhân viên để biết thông tin hiện tại.",
    howToReadHeading: "Cách đọc ký hiệu",
    howToReadItems: [
      "Chữ cái chỉ allergen, chữ số chỉ phụ gia.",
      "Món không có mã không có nghĩa chắc chắn là không chứa allergen.",
      "Với món có biến thể (ví dụ đậu hũ, gà hoặc tôm), mã có thể khác theo từng biến thể. Biến thể được chọn là căn cứ.",
    ],
    onRequestHeading: "“Allergen hỏi nhân viên”",
    onRequestBody:
      "Với món chưa có mã allergen, chúng tôi cố ý không ghi “không có allergen” mà ghi “allergen hỏi nhân viên” – trên thực đơn và khi trao đổi trực tiếp. Vui lòng hỏi nhân viên để biết thông tin cụ thể.",
    crossHeading: "Nhiễm chéo",
    crossBody:
      "Dù được chuẩn bị cẩn thận, trong bếp vẫn có thể có dấu vết allergen do dùng chung chảo, dầu, dao và thớt với cá, động vật giáp xác, đậu phộng, gluten và vừng. Nếu bạn bị dị ứng, vui lòng trao đổi với chúng tôi trước khi gọi món.",
    contactHeading: "Câu hỏi về allergen?",
    contactBody: "Hãy hỏi nhân viên hoặc gọi cho chúng tôi:",
  },
};
