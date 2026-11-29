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
  notice: NoticeCopy;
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
  notice: NoticeCopy;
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
  de: "Stand: 29.11.2026 · Arbeitsstand, nicht launch-fertig.",
  en: "As of 29 November 2026 · work in progress, not launch-ready.",
  vi: "Cập nhật: 29.11.2026 · bản đang soạn, chưa sẵn sàng ra mắt.",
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

const placeholderNotice = {
  de: {
    title: "Platzhalter – vor Launch ersetzen",
    body: "Diese Seite ist ein Arbeitsstand und noch keine launchfähige Rechtstext-Fassung. Fehlende Angaben sind mit [FEHLT: …] markiert, offene Prüfpunkte mit [PRÜFEN: …]. Beides muss vor dem öffentlichen Launch ergänzt bzw. rechtlich geprüft werden.",
  },
  en: {
    title: "Placeholder – replace before launch",
    body: "This page is a work in progress and not a launch-ready legal text. Missing details are marked [MISSING: …], open checks with [CHECK: …]. Both must be completed or legally reviewed before public launch.",
  },
  vi: {
    title: "Bản tạm – thay thế trước khi ra mắt",
    body: "Trang này là bản đang soạn, chưa phải văn bản pháp lý sẵn sàng ra mắt. Thông tin còn thiếu được đánh dấu [THIẾU: …], điểm cần kiểm tra [KIỂM TRA: …]. Cần bổ sung và rà soát pháp lý trước khi ra mắt công khai.",
  },
} satisfies Record<Locale, NoticeCopy>;

export const imprintCopy: Record<Locale, ImprintCopy> = {
  de: {
    metaTitle: "Impressum – 3S Sushi Leipzig",
    metaDescription:
      "Impressum von 3S Sushi Leipzig – Arbeitsstand mit noch offenen Pflichtangaben nach § 5 DDG.",
    eyebrow: eyebrow.de,
    lede: "Pflichtangaben nach § 5 DDG und § 18 Abs. 2 MStV. Die Angaben sind noch nicht vollständig und müssen vor dem Launch ergänzt werden.",
    notice: placeholderNotice.de,
    authoritative: authoritative.de,
    updated: updated.de,
    fieldsHeading: "Anbieterkennzeichnung",
    fields: [
      {
        label: "Name und Rechtsform",
        value:
          "[FEHLT: eingetragener Name und Rechtsform, z. B. „Inhaber …“ oder GmbH]",
        pending: true,
      },
      {
        label: "Anschrift",
        value: "Lützner Str. 133, 04179 Leipzig, Deutschland",
        note: "[PRÜFEN: ladungsfähige Anschrift bestätigen]",
      },
      {
        label: "Telefon",
        value: "0341 24706728 · 0341 24841334",
        note: "[PRÜFEN: zu veröffentlichende Nummer(n) festlegen]",
      },
      {
        label: "E-Mail",
        value: "[FEHLT: geschäftliche E-Mail-Adresse]",
        pending: true,
      },
      {
        label: "Vertreten durch",
        value: "[FEHLT: Vor- und Nachname der vertretungsberechtigten Person]",
        pending: true,
      },
      {
        label: "Umsatzsteuer-Identifikationsnummer (§ 27a UStG)",
        value: "[FEHLT: nur veröffentlichen, wenn tatsächlich vorhanden]",
        pending: true,
      },
      {
        label: "Handelsregister",
        value: "[FEHLT: Registergericht und Registernummer, falls vorhanden]",
        pending: true,
      },
      {
        label: "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)",
        value: "[FEHLT: Name und Anschrift]",
        pending: true,
      },
    ],
    fieldsNote:
      "USt-IdNr. und Handelsregister sind öffentliche Angaben und werden nur veröffentlicht, wenn sie tatsächlich vorliegen.",
    disputeHeading: "Verbraucherstreitbeilegung",
    disputeBody: [
      "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. [PRÜFEN: Formulierung durch Rechtsberatung bestätigen]",
      "Die frühere EU-Plattform zur Online-Streitbeilegung (OS-Plattform) wurde am 20.07.2025 eingestellt. Ein Link dorthin entfällt.",
    ],
    sensitiveHeading: "Keine sensiblen Daten",
    sensitiveBody:
      "Auf dieser Seite werden bewusst keine privaten Dokumente oder sensiblen Daten veröffentlicht: keine Ausweis- oder Passnummern, Geburtsdaten, Bankverbindungen, Steuernummern, Unterschriften oder privaten Kontaktdaten. Bei einem Einzelunternehmen kann die Nennung des Inhabernamens erforderlich sein; das ist rechtlich zu prüfen.",
    beforeLaunchHeading: "Vor dem Launch zu klären",
    beforeLaunchItems: [
      "Vollständige Anbieterangaben inklusive Rechtsform, vertretungsberechtigter Person und geschäftlicher E-Mail eintragen.",
      "USt-IdNr. und Handelsregister nur bei tatsächlichem Vorliegen ergänzen.",
      "Ladungsfähige Anschrift und zu veröffentlichende Telefonnummern bestätigen.",
      "Rechtliche Prüfung durch Anwalt oder Steuerberater; die deutsche Fassung ist maßgeblich.",
    ],
  },
  en: {
    metaTitle: "Legal notice – 3S Sushi Leipzig",
    metaDescription:
      "Legal notice for 3S Sushi Leipzig – a work in progress with mandatory § 5 DDG details still open.",
    eyebrow: eyebrow.en,
    lede: "Mandatory information under § 5 DDG and § 18 (2) MStV. The details are not yet complete and must be added before launch.",
    notice: placeholderNotice.en,
    authoritative: authoritative.en,
    updated: updated.en,
    fieldsHeading: "Provider information",
    fields: [
      {
        label: "Name and legal form",
        value:
          "[MISSING: registered name and legal form, e.g. “owner …” or GmbH]",
        pending: true,
      },
      {
        label: "Address",
        value: "Lützner Str. 133, 04179 Leipzig, Germany",
        note: "[CHECK: confirm the address where official documents can be served]",
      },
      {
        label: "Phone",
        value: "0341 24706728 · 0341 24841334",
        note: "[CHECK: decide which number(s) to publish]",
      },
      {
        label: "Email",
        value: "[MISSING: business email address]",
        pending: true,
      },
      {
        label: "Represented by",
        value:
          "[MISSING: first and last name of the authorised representative]",
        pending: true,
      },
      {
        label: "VAT identification number (§ 27a UStG)",
        value: "[MISSING: publish only if one actually exists]",
        pending: true,
      },
      {
        label: "Commercial register",
        value: "[MISSING: register court and register number, if applicable]",
        pending: true,
      },
      {
        label: "Responsible for content (§ 18 (2) MStV)",
        value: "[MISSING: name and address]",
        pending: true,
      },
    ],
    fieldsNote:
      "The VAT ID and commercial register are public details and will only be published if they actually exist.",
    disputeHeading: "Consumer dispute resolution",
    disputeBody: [
      "We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board. [CHECK: confirm wording with legal advice]",
      "The former EU online dispute resolution platform (ODR platform) was discontinued on 20 July 2025. No link to it is provided.",
    ],
    sensitiveHeading: "No sensitive data",
    sensitiveBody:
      "This page deliberately publishes no private documents or sensitive data: no identity card or passport numbers, dates of birth, bank details, tax numbers, signatures or private contact details. A sole proprietorship may be required to name its owner; this needs legal review.",
    beforeLaunchHeading: "To resolve before launch",
    beforeLaunchItems: [
      "Add complete provider details, including legal form, authorised representative and business email.",
      "Add the VAT ID and commercial register only if they actually exist.",
      "Confirm the address for service and the phone number(s) to publish.",
      "Obtain legal review from a lawyer or tax adviser; the German version is authoritative.",
    ],
  },
  vi: {
    metaTitle: "Thông tin pháp lý – 3S Sushi Leipzig",
    metaDescription:
      "Thông tin pháp lý của 3S Sushi Leipzig – bản đang soạn, còn thiếu các thông tin bắt buộc theo § 5 DDG.",
    eyebrow: eyebrow.vi,
    lede: "Thông tin bắt buộc theo § 5 DDG và § 18 khoản 2 MStV. Nội dung chưa đầy đủ và phải được bổ sung trước khi ra mắt.",
    notice: placeholderNotice.vi,
    authoritative: authoritative.vi,
    updated: updated.vi,
    fieldsHeading: "Thông tin nhà cung cấp",
    fields: [
      {
        label: "Tên và hình thức pháp lý",
        value:
          "[THIẾU: tên đăng ký và hình thức pháp lý, ví dụ “chủ hộ …” hoặc GmbH]",
        pending: true,
      },
      {
        label: "Địa chỉ",
        value: "Lützner Str. 133, 04179 Leipzig, Đức",
        note: "[KIỂM TRA: xác nhận địa chỉ có thể nhận thư chính thức]",
      },
      {
        label: "Điện thoại",
        value: "0341 24706728 · 0341 24841334",
        note: "[KIỂM TRA: chốt số điện thoại sẽ công bố]",
      },
      {
        label: "E-Mail",
        value: "[THIẾU: địa chỉ email doanh nghiệp]",
        pending: true,
      },
      {
        label: "Người đại diện",
        value: "[THIẾU: họ tên người đại diện có thẩm quyền]",
        pending: true,
      },
      {
        label: "Mã số thuế GTGT (USt-IdNr. theo § 27a UStG)",
        value: "[THIẾU: chỉ công bố nếu thực tế có]",
        pending: true,
      },
      {
        label: "Sổ đăng ký thương mại",
        value: "[THIẾU: tòa án đăng ký và số đăng ký, nếu có]",
        pending: true,
      },
      {
        label: "Chịu trách nhiệm nội dung (§ 18 khoản 2 MStV)",
        value: "[THIẾU: họ tên và địa chỉ]",
        pending: true,
      },
    ],
    fieldsNote:
      "USt-IdNr. và sổ đăng ký thương mại là thông tin công khai và chỉ được công bố khi thực tế có.",
    disputeHeading: "Giải quyết tranh chấp với người tiêu dùng",
    disputeBody: [
      "Chúng tôi không sẵn sàng và không có nghĩa vụ tham gia thủ tục giải quyết tranh chấp tại cơ quan hòa giải người tiêu dùng. [KIỂM TRA: câu chữ do tư vấn pháp lý xác nhận]",
      "Nền tảng giải quyết tranh chấp trực tuyến của EU (OS-Plattform) trước đây đã ngừng hoạt động từ ngày 20.07.2025; không còn liên kết tới nền tảng này.",
    ],
    sensitiveHeading: "Không có dữ liệu nhạy cảm",
    sensitiveBody:
      "Trang này cố ý không công bố giấy tờ cá nhân hay dữ liệu nhạy cảm: không số CMND/CCCD/hộ chiếu, ngày sinh, tài khoản ngân hàng, mã số thuế, chữ ký hoặc thông tin liên hệ cá nhân. Nếu là hộ kinh doanh cá nhân, có thể phải nêu tên chủ hộ; cần tư vấn pháp lý.",
    beforeLaunchHeading: "Cần làm rõ trước khi ra mắt",
    beforeLaunchItems: [
      "Bổ sung đầy đủ thông tin nhà cung cấp, gồm hình thức pháp lý, người đại diện và email doanh nghiệp.",
      "Chỉ bổ sung USt-IdNr. và sổ đăng ký thương mại khi thực tế có.",
      "Xác nhận địa chỉ nhận thư chính thức và số điện thoại sẽ công bố.",
      "Rà soát pháp lý bởi luật sư hoặc tư vấn thuế; bản tiếng Đức là bản có hiệu lực.",
    ],
  },
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  de: {
    metaTitle: "Datenschutz – 3S Sushi Leipzig",
    metaDescription:
      "Datenschutzerklärung von 3S Sushi Leipzig – Arbeitsstand nach Art. 13 DSGVO, vor Launch zu vervollständigen.",
    eyebrow: eyebrow.de,
    lede: "Informationen nach Art. 13 DSGVO und § 25 TDDDG. Diese Fassung ist ein Arbeitsstand: Verantwortlicher, Dienstleister und Speicherdauer sind noch nicht abschließend geklärt.",
    notice: placeholderNotice.de,
    authoritative: authoritative.de,
    updated: updated.de,
    sectionsHeading: "Verarbeitungen im Überblick",
    sections: [
      {
        heading: "Verantwortlicher",
        body: "Verantwortlich für die Datenverarbeitung ist der Betreiber des Restaurants. [FEHLT: Name, Anschrift, E-Mail und Telefon des Verantwortlichen]",
      },
      {
        heading: "Hosting und Server-Logfiles (DigitalOcean)",
        body: "Die Website wird bei DigitalOcean, LLC (USA) gehostet. Beim Aufruf werden insbesondere IP-Adresse, Zeitpunkt, aufgerufene URL, User-Agent und Referrer in Server-Logfiles verarbeitet. Zweck: Bereitstellung und Sicherheit des Angebots; Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. [PRÜFEN: Auftragsverarbeitungsvertrag, SCC/DPF und Löschfrist]",
      },
      {
        heading: "Cloudflare CDN/DNS/Proxy",
        body: "Cloudflare, Inc. (USA) wird für DNS, CDN und Proxy eingesetzt. Dabei werden IP-Adresse, Request-Metadaten und Sicherheits-Logs verarbeitet. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. [PRÜFEN: AVV/DPA, SCC/DPF und Aufbewahrung der Logs]",
      },
      {
        heading: "Reservierungsanfrage",
        body: "Über das Formular werden Name, Telefon, E-Mail, Datum, Uhrzeit, Personenzahl und Anmerkung verarbeitet, um die Anfrage zu bearbeiten und zu beantworten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO. Es gibt keine Datenbank; die Anfrage wird per E-Mail versendet. [PRÜFEN: Aufbewahrungsdauer im Postfach und Löschzuständigkeit]",
      },
      {
        heading: "Resend (E-Mail-Versand)",
        body: "Für den Versand der Reservierungs-E-Mail wird Resend Inc. (USA) als Auftragsverarbeiter eingesetzt. Die Formulardaten werden dabei an Resend übermittelt. [PRÜFEN: AVV/DPA und Übermittlungsgrundlage]",
      },
      {
        heading: "Webanalyse (Cloudflare Web Analytics)",
        body: "Geplant ist Cloudflare Web Analytics ohne Cookies, mit aggregierten Auswertungen ohne personenbezogene Profile. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. [PRÜFEN: AVV/DPA und tatsächliche Konfiguration]",
      },
      {
        heading: "Weitere Dienste",
        body: "Sentry (Fehlermeldungen), UptimeRobot (Verfügbarkeitsüberwachung), Cloudflare R2 mit restic (Backups) und GitHub Actions (CI) sind zu prüfen und nur bei tatsächlichem Einsatz mit Zweck, Datenkategorien und Rechtsgrundlage zu nennen. [PRÜFEN: Einsatz, Datenverarbeitung und AVV/DPA je Dienst]",
      },
      {
        heading: "OpenStreetMap (Karte auf Klick)",
        body: "Die Karte wird erst nach einem Klick geladen. Vor dem Klick werden keine Daten an OpenStreetMap übertragen. Nach dem Klick kann die IP-Adresse an die OpenStreetMap Foundation (UK) übermittelt werden; es gelten deren Datenschutzhinweise. [PRÜFEN: finale Umsetzung und Datenschutzlink]",
      },
      {
        heading: "Cookies und localStorage",
        body: "Es werden keine Tracking-Cookies eingesetzt. Die Sprache steckt in der URL; localStorage speichert nur das Theme. [PRÜFEN: § 25 Abs. 2 TDDDG; kein Cookie-Banner in Phase 1]",
      },
      {
        heading: "Ihre Rechte",
        body: "Sie haben nach Art. 15–21 DSGVO Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Zudem können Sie sich bei der Sächsischen Datenschutzbeauftragten beschweren. [FEHLT: Kontaktadresse für Datenschutzanfragen]",
      },
      {
        heading: "Speicherdauer",
        body: "Die konkreten Löschfristen für Server-Logs, Reservierungs-E-Mails, Analytics, Kartenaufrufe und Backups sind noch festzulegen. [PRÜFEN: Fristen je Verarbeitung]",
      },
    ],
    beforeLaunchHeading: "Vor dem Launch zu klären",
    beforeLaunchItems: [
      "Verantwortlichen mit Name, Anschrift, E-Mail und Telefon benennen.",
      "Auftragsverarbeitung und Drittlandübermittlung für DigitalOcean, Cloudflare und Resend prüfen und dokumentieren.",
      "Tatsächlichen Einsatz von Sentry, UptimeRobot, R2 und GitHub Actions bestätigen oder Dienste entfernen.",
      "Löschfristen für Logs, E-Mails, Analytics und Backups festlegen.",
      "Datenschutzerklärung rechtlich prüfen; die deutsche Fassung ist maßgeblich.",
    ],
  },
  en: {
    metaTitle: "Privacy – 3S Sushi Leipzig",
    metaDescription:
      "Privacy notice for 3S Sushi Leipzig – a work in progress under Art. 13 GDPR, to be completed before launch.",
    eyebrow: eyebrow.en,
    lede: "Information under Art. 13 GDPR and § 25 TDDDG. This version is a work in progress: the controller, processors and retention periods are not yet finalised.",
    notice: placeholderNotice.en,
    authoritative: authoritative.en,
    updated: updated.en,
    sectionsHeading: "Processing at a glance",
    sections: [
      {
        heading: "Controller",
        body: "The restaurant operator is responsible for data processing. [MISSING: name, address, email and phone of the controller]",
      },
      {
        heading: "Hosting and server log files (DigitalOcean)",
        body: "The website is hosted by DigitalOcean, LLC (USA). When the site is accessed, server log files process in particular the IP address, time, requested URL, user agent and referrer. Purpose: providing and securing the service; legal basis: Art. 6 (1) (f) GDPR. [CHECK: data processing agreement, SCC/DPF and deletion period]",
      },
      {
        heading: "Cloudflare CDN/DNS/proxy",
        body: "Cloudflare, Inc. (USA) is used for DNS, CDN and proxy. This processes IP addresses, request metadata and security logs. Legal basis: Art. 6 (1) (f) GDPR. [CHECK: DPA, SCC/DPF and log retention]",
      },
      {
        heading: "Reservation request",
        body: "The form processes name, phone, email, date, time, party size and notes in order to handle and answer the request. Legal basis: Art. 6 (1) (b) and (f) GDPR. There is no database; the request is sent by email. [CHECK: mailbox retention period and deletion responsibility]",
      },
      {
        heading: "Resend (email delivery)",
        body: "Resend Inc. (USA) is used as a processor to send the reservation email. The form data is transmitted to Resend for this purpose. [CHECK: DPA and transfer basis]",
      },
      {
        heading: "Web analytics (Cloudflare Web Analytics)",
        body: "The plan is to use Cloudflare Web Analytics without cookies, with aggregate evaluations and no personal profiles. Legal basis: Art. 6 (1) (f) GDPR. [CHECK: DPA and actual configuration]",
      },
      {
        heading: "Other services",
        body: "Sentry (error reports), UptimeRobot (availability monitoring), Cloudflare R2 with restic (backups) and GitHub Actions (CI) must be reviewed and named only if actually used, together with purpose, data categories and legal basis. [CHECK: use, data processing and DPA for each service]",
      },
      {
        heading: "OpenStreetMap (click-to-load map)",
        body: "The map loads only after a click. No data is transmitted to OpenStreetMap before the click. After the click, the IP address may be transmitted to the OpenStreetMap Foundation (UK); its privacy notice applies. [CHECK: final implementation and privacy link]",
      },
      {
        heading: "Cookies and localStorage",
        body: "No tracking cookies are used. The language is in the URL; localStorage stores only the theme. [CHECK: § 25 (2) TDDDG; no cookie banner in phase 1]",
      },
      {
        heading: "Your rights",
        body: "Under Art. 15–21 GDPR you have rights of access, rectification, erasure, restriction, data portability and objection. You may also complain to the Saxon Data Protection Commissioner. [MISSING: contact address for privacy requests]",
      },
      {
        heading: "Retention period",
        body: "The specific deletion periods for server logs, reservation emails, analytics, map loads and backups still have to be defined. [CHECK: periods for each processing operation]",
      },
    ],
    beforeLaunchHeading: "To resolve before launch",
    beforeLaunchItems: [
      "Name the controller with name, address, email and phone.",
      "Review and document processing agreements and third-country transfers for DigitalOcean, Cloudflare and Resend.",
      "Confirm whether Sentry, UptimeRobot, R2 and GitHub Actions are actually used, or remove those services.",
      "Define deletion periods for logs, emails, analytics and backups.",
      "Obtain legal review of the privacy notice; the German version is authoritative.",
    ],
  },
  vi: {
    metaTitle: "Quyền riêng tư – 3S Sushi Leipzig",
    metaDescription:
      "Chính sách dữ liệu của 3S Sushi Leipzig – bản đang soạn theo Art. 13 DSGVO, cần hoàn thiện trước khi ra mắt.",
    eyebrow: eyebrow.vi,
    lede: "Thông tin theo Art. 13 DSGVO và § 25 TDDDG. Bản này đang được soạn: người kiểm soát dữ liệu, nhà cung cấp dịch vụ và thời hạn lưu chưa được chốt.",
    notice: placeholderNotice.vi,
    authoritative: authoritative.vi,
    updated: updated.vi,
    sectionsHeading: "Tổng quan về xử lý dữ liệu",
    sections: [
      {
        heading: "Người kiểm soát dữ liệu",
        body: "Chủ nhà hàng chịu trách nhiệm xử lý dữ liệu. [THIẾU: tên, địa chỉ, email và điện thoại của người kiểm soát dữ liệu]",
      },
      {
        heading: "Lưu trữ và nhật ký máy chủ (DigitalOcean)",
        body: "Website được lưu trữ tại DigitalOcean, LLC (Mỹ). Khi truy cập, nhật ký máy chủ ghi lại địa chỉ IP, thời điểm, URL, user agent và referrer. Mục đích: vận hành và bảo mật dịch vụ; cơ sở pháp lý: Art. 6 khoản 1 lit. f DSGVO. [KIỂM TRA: hợp đồng xử lý dữ liệu, SCC/DPF và thời hạn xóa]",
      },
      {
        heading: "Cloudflare CDN/DNS/Proxy",
        body: "Cloudflare, Inc. (Mỹ) được dùng cho DNS, CDN và proxy. Địa chỉ IP, metadata yêu cầu và nhật ký bảo mật được xử lý. Cơ sở pháp lý: Art. 6 khoản 1 lit. f DSGVO. [KIỂM TRA: DPA, SCC/DPF và thời gian lưu log]",
      },
      {
        heading: "Yêu cầu đặt bàn",
        body: "Biểu mẫu xử lý họ tên, điện thoại, email, ngày, giờ, số khách và ghi chú để tiếp nhận và phản hồi yêu cầu. Cơ sở pháp lý: Art. 6 khoản 1 lit. b và f DSGVO. Không có cơ sở dữ liệu; yêu cầu được gửi qua email. [KIỂM TRA: thời hạn lưu trong hộp thư và người chịu trách nhiệm xóa]",
      },
      {
        heading: "Resend (gửi email)",
        body: "Resend Inc. (Mỹ) được dùng làm bên xử lý để gửi email đặt bàn; dữ liệu biểu mẫu được chuyển cho Resend. [KIỂM TRA: DPA và cơ sở chuyển dữ liệu]",
      },
      {
        heading: "Phân tích web (Cloudflare Web Analytics)",
        body: "Dự kiến dùng Cloudflare Web Analytics không cookie, chỉ tổng hợp, không tạo hồ sơ cá nhân. Cơ sở pháp lý: Art. 6 khoản 1 lit. f DSGVO. [KIỂM TRA: DPA và cấu hình thực tế]",
      },
      {
        heading: "Các dịch vụ khác",
        body: "Sentry (báo lỗi), UptimeRobot (giám sát hoạt động), Cloudflare R2 với restic (sao lưu) và GitHub Actions (CI) cần được rà soát; chỉ nêu khi thực tế sử dụng, kèm mục đích, loại dữ liệu và cơ sở pháp lý. [KIỂM TRA: sử dụng thực tế, xử lý dữ liệu và DPA từng dịch vụ]",
      },
      {
        heading: "OpenStreetMap (bản đồ tải khi bấm)",
        body: "Bản đồ chỉ tải sau khi người dùng bấm. Trước đó không có dữ liệu nào được gửi tới OpenStreetMap. Sau khi bấm, địa chỉ IP có thể được gửi tới OpenStreetMap Foundation (Anh); áp dụng chính sách dữ liệu của họ. [KIỂM TRA: cách triển khai cuối và liên kết chính sách]",
      },
      {
        heading: "Cookie và localStorage",
        body: "Không dùng cookie theo dõi. Ngôn ngữ nằm trong URL; localStorage chỉ lưu giao diện. [KIỂM TRA: § 25 khoản 2 TDDDG; giai đoạn 1 không dùng banner cookie]",
      },
      {
        heading: "Quyền của bạn",
        body: "Bạn có các quyền theo Art. 15–21 DSGVO: xem, sửa, xóa, hạn chế xử lý, chuyển dữ liệu và phản đối. Bạn cũng có thể khiếu nại tới Cơ quan Bảo vệ dữ liệu bang Sachsen. [THIẾU: địa chỉ liên hệ cho yêu cầu dữ liệu]",
      },
      {
        heading: "Thời hạn lưu",
        body: "Thời hạn xóa cụ thể cho nhật ký máy chủ, email đặt bàn, phân tích, lượt tải bản đồ và bản sao lưu vẫn cần được xác định. [KIỂM TRA: thời hạn cho từng hoạt động xử lý]",
      },
    ],
    beforeLaunchHeading: "Cần làm rõ trước khi ra mắt",
    beforeLaunchItems: [
      "Xác định người kiểm soát dữ liệu với tên, địa chỉ, email và điện thoại.",
      "Rà soát và ghi nhận DPA/chuyển dữ liệu quốc tế cho DigitalOcean, Cloudflare và Resend.",
      "Xác nhận có thực sự dùng Sentry, UptimeRobot, R2 và GitHub Actions hay không, hoặc bỏ các dịch vụ này.",
      "Ấn định thời hạn xóa cho log, email, phân tích và bản sao lưu.",
      "Rà soát pháp lý chính sách dữ liệu; bản tiếng Đức là bản có hiệu lực.",
    ],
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
      title: "Vorläufiger Stand",
      body: "Die Zuordnung der Codes zu den einzelnen Gerichten ist noch nicht vollständig geprüft. Diese Seite erklärt die Legende; verbindliche Auskünfte zu einem Gericht erhalten Sie bei unserem Personal. [PRÜFEN: Allergen-Mapping und rechtliche Prüfung vor dem Launch]",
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
      "In der vorliegenden Legende stehen H und I beide für „Schalenfrüchte“. Das ist vermutlich ein Fehler in der Druckvorlage. Wir ändern die Bedeutung nicht eigenmächtig; die Zuordnung wird vor dem Launch mit Küche und Druckerei bestätigt. [PRÜFEN]",
    sulfiteHeading: "Hinweis zu Sulfiten (12)",
    sulfiteBody:
      "Sulfite sind in der Legende als Zusatzstoff 12 geführt. Nach LMIV gehören Sulfite jedoch zu den 14 kennzeichnungspflichtigen Allergenen. Wie die Angabe künftig dargestellt wird, ist rechtlich zu prüfen. [PRÜFEN]",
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
      "Trotz sorgfältiger Zubereitung können in der Küche Spuren von Allergenen entstehen, zum Beispiel durch gemeinsame Pfannen, Öl, Messer und Schneidebretter mit Fisch, Krustentieren, Erdnüssen, Gluten und Sesam. Bei einer Allergie sprechen Sie uns bitte vor der Bestellung an. [PRÜFEN: Bestätigung durch die Küche]",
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
      title: "Provisional status",
      body: "The codes have not yet been fully checked against every dish. This page explains the legend; binding information about a dish is available from our staff. [CHECK: allergen mapping and legal review before launch]",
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
      "In the current legend, both H and I stand for “tree nuts”. This is probably an error in the print template. We do not change the meaning on our own; the assignment will be confirmed with the kitchen and printer before launch. [CHECK]",
    sulfiteHeading: "Note on sulphites (12)",
    sulfiteBody:
      "Sulphites are listed as additive 12 in the legend. Under the LMIV, however, sulphites are among the 14 allergens that must be declared. How this will be presented in future is subject to legal review. [CHECK]",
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
      "Despite careful preparation, traces of allergens may occur in the kitchen, for example through shared pans, oil, knives and cutting boards with fish, crustaceans, peanuts, gluten and sesame. If you have an allergy, please speak to us before ordering. [CHECK: confirmation by the kitchen]",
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
      title: "Tình trạng tạm thời",
      body: "Mã allergen chưa được đối chiếu đầy đủ với từng món. Trang này giải thích bảng chú thích; thông tin có hiệu lực cho từng món do nhân viên cung cấp. [KIỂM TRA: mapping allergen và rà soát pháp lý trước khi ra mắt]",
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
      "Trong bảng chú thích hiện tại, H và I đều ghi “Schalenfrüchte” (các loại hạt). Đây có thể là lỗi của bản in. Chúng tôi không tự ý đổi nghĩa; việc xác nhận sẽ được thực hiện với bếp và nhà in trước khi ra mắt. [KIỂM TRA]",
    sulfiteHeading: "Lưu ý về sulfite (12)",
    sulfiteBody:
      "Sulfite được ghi trong bảng phụ gia là số 12. Tuy nhiên theo LMIV, sulfite thuộc 14 allergen phải công bố. Cách trình bày sẽ được rà soát pháp lý trước khi ra mắt. [KIỂM TRA]",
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
      "Dù được chuẩn bị cẩn thận, trong bếp vẫn có thể có dấu vết allergen do dùng chung chảo, dầu, dao và thớt với cá, động vật giáp xác, đậu phộng, gluten và vừng. Nếu bạn bị dị ứng, vui lòng trao đổi với chúng tôi trước khi gọi món. [KIỂM TRA: bếp xác nhận]",
    contactHeading: "Câu hỏi về allergen?",
    contactBody: "Hãy hỏi nhân viên hoặc gọi cho chúng tôi:",
  },
};
