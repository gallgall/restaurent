import type { Locale, Weekday } from "@/content/types";
import type { ReservationValidationMessages } from "@/lib/validation/reservation";

export interface VisitFormCopy {
  cardTitle: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  dateHint: string;
  time: string;
  timeHint: string;
  choose: string;
  party: string;
  partyHint: string;
  notes: string;
  notesPlaceholder: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  successNote: string;
  another: string;
  errorTitle: string;
  errorBody: string;
  callTitle: string;
  privacyBefore: string;
  privacyLink: string;
  privacyAfter: string;
  errors: ReservationValidationMessages;
}

export interface VisitCopy {
  eyebrow: string;
  title: string;
  intro: string;
  addressNote: string;
  hoursNote: string;
  weekdays: Record<Weekday, string>;
  mapPrivacy: string;
  mapOpen: string;
  mapIframeTitle: string;
  reserveEyebrow: string;
  reserveBody: string;
  groupNote: string;
  form: VisitFormCopy;
}

export const visitCopy: Record<Locale, VisitCopy> = {
  de: {
    eyebrow: "Besuch",
    title: "Besuch & Reservierung.",
    intro:
      "Sie finden uns in Neulindenau, direkt an der Lützner Straße. Täglich von 12:00 bis 22:00 Uhr – reservieren Sie am besten vorher.",
    addressNote: "Neulindenau · direkt an der Lützner Straße",
    hoursNote: "Vorläufige Zeiten. Feiertage können abweichen.",
    weekdays: {
      monday: "Montag",
      tuesday: "Dienstag",
      wednesday: "Mittwoch",
      thursday: "Donnerstag",
      friday: "Freitag",
      saturday: "Samstag",
      sunday: "Sonntag",
    },
    mapPrivacy:
      "Beim Laden der Karte werden Daten an OpenStreetMap übertragen.",
    mapOpen: "In OpenStreetMap öffnen",
    mapIframeTitle: "OpenStreetMap – Lützner Str. 133, 04179 Leipzig",
    reserveEyebrow: "Reservierung",
    reserveBody:
      "Ob Mittagessen, Familienabend oder eine Runde Freunde: Schicken Sie uns eine Anfrage. Wir melden uns zur Bestätigung – telefonisch oder per E-Mail.",
    groupNote: "Für mehr als 12 Personen rufen Sie uns bitte direkt an.",
    form: {
      cardTitle: "Reservierungsanfrage",
      name: "Name",
      phone: "Telefon",
      email: "E-Mail (optional)",
      date: "Datum",
      dateHint: "Heute bis 30 Tage im Voraus.",
      time: "Uhrzeit",
      timeHint: "Täglich 12:00–21:30 Uhr.",
      choose: "Bitte wählen",
      party: "Personen",
      partyHint: "1–12 Personen. Für größere Gruppen bitte anrufen.",
      notes: "Anmerkung (optional)",
      notesPlaceholder: "Allergien, Kinderstuhl, Anlass …",
      submit: "Anfrage senden",
      submitting: "Wird gesendet…",
      successTitle: "Vielen Dank!",
      successBody:
        "Ihre Reservierungsanfrage ist bei uns eingegangen. Wir bestätigen sie telefonisch oder per E-Mail.",
      successNote: "Dies ist eine Anfrage, keine feste Buchung.",
      another: "Weitere Anfrage",
      errorTitle: "Die Anfrage konnte nicht gesendet werden.",
      errorBody:
        "Bitte versuchen Sie es später erneut oder rufen Sie uns direkt an.",
      callTitle: "Telefonisch reservieren:",
      privacyBefore: "Ich habe die ",
      privacyLink: "Datenschutzerklärung",
      privacyAfter:
        " gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Reservierungsanfrage einverstanden.",
      errors: {
        name: "Bitte geben Sie Ihren Namen an (mindestens 2 Zeichen).",
        phone: "Bitte geben Sie eine gültige Telefonnummer an.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        dateInvalid: "Bitte wählen Sie ein gültiges Datum.",
        datePast: "Das Datum liegt in der Vergangenheit.",
        dateTooFar: "Reservierungen sind bis 30 Tage im Voraus möglich.",
        timeInvalid: "Bitte wählen Sie eine Uhrzeit.",
        timeOutsideHours: "Wir sind täglich von 12:00 bis 22:00 Uhr geöffnet.",
        tooSoon:
          "Reservierungen sind mindestens 2 Stunden im Voraus möglich.",
        party:
          "Bitte wählen Sie 1 bis 12 Personen. Für größere Gruppen rufen Sie uns bitte an.",
        notes: "Die Anmerkung darf höchstens 500 Zeichen lang sein.",
        privacy: "Bitte stimmen Sie der Datenschutzerklärung zu.",
        honeypot: "Ungültige Anfrage.",
      },
    },
  },
  en: {
    eyebrow: "Visit",
    title: "Visit & Reservations.",
    intro:
      "You'll find us in Neulindenau, right on Lützner Straße. Open daily from 12:00 to 22:00 – booking ahead is best.",
    addressNote: "Neulindenau · right on Lützner Straße",
    hoursNote: "Provisional times. Public holidays may differ.",
    weekdays: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
    },
    mapPrivacy: "Loading the map sends data to OpenStreetMap.",
    mapOpen: "Open in OpenStreetMap",
    mapIframeTitle: "OpenStreetMap – Lützner Str. 133, 04179 Leipzig",
    reserveEyebrow: "Reservation",
    reserveBody:
      "Whether it's lunch, a family dinner or an evening with friends: send us a request. We'll confirm by phone or email.",
    groupNote: "For groups of more than 12, please call us directly.",
    form: {
      cardTitle: "Reservation request",
      name: "Name",
      phone: "Phone",
      email: "Email (optional)",
      date: "Date",
      dateHint: "Today up to 30 days ahead.",
      time: "Time",
      timeHint: "Daily 12:00–21:30.",
      choose: "Please choose",
      party: "Party size",
      partyHint: "1–12 people. For larger groups, please call.",
      notes: "Notes (optional)",
      notesPlaceholder: "Allergies, high chair, occasion …",
      submit: "Send request",
      submitting: "Sending…",
      successTitle: "Thank you!",
      successBody:
        "Your reservation request has reached us. We'll confirm by phone or email.",
      successNote: "This is a request, not a confirmed booking.",
      another: "Send another request",
      errorTitle: "The request could not be sent.",
      errorBody: "Please try again later or call us directly.",
      callTitle: "Reserve by phone:",
      privacyBefore: "I have read the ",
      privacyLink: "privacy policy",
      privacyAfter:
        " and agree to the processing of my data to handle the reservation request.",
      errors: {
        name: "Please enter your name (at least 2 characters).",
        phone: "Please enter a valid phone number.",
        email: "Please enter a valid email address.",
        dateInvalid: "Please choose a valid date.",
        datePast: "The date is in the past.",
        dateTooFar: "Reservations are possible up to 30 days ahead.",
        timeInvalid: "Please choose a time.",
        timeOutsideHours: "We are open daily from 12:00 to 22:00.",
        tooSoon: "Reservations require at least 2 hours' notice.",
        party:
          "Please choose 1 to 12 people. For larger groups, please call us.",
        notes: "Notes may be at most 500 characters.",
        privacy: "Please agree to the privacy policy.",
        honeypot: "Invalid request.",
      },
    },
  },
  vi: {
    eyebrow: "Ghé thăm",
    title: "Ghé thăm & đặt bàn.",
    intro:
      "Chúng tôi ở Neulindenau, ngay trên phố Lützner Straße. Mở cửa hằng ngày từ 12:00 đến 22:00 – bạn nên đặt bàn trước.",
    addressNote: "Neulindenau · ngay trên phố Lützner Straße",
    hoursNote: "Giờ tạm thời. Ngày lễ có thể thay đổi.",
    weekdays: {
      monday: "Thứ Hai",
      tuesday: "Thứ Ba",
      wednesday: "Thứ Tư",
      thursday: "Thứ Năm",
      friday: "Thứ Sáu",
      saturday: "Thứ Bảy",
      sunday: "Chủ Nhật",
    },
    mapPrivacy: "Khi tải bản đồ, dữ liệu sẽ được gửi đến OpenStreetMap.",
    mapOpen: "Mở trong OpenStreetMap",
    mapIframeTitle: "OpenStreetMap – Lützner Str. 133, 04179 Leipzig",
    reserveEyebrow: "Đặt bàn",
    reserveBody:
      "Dù là bữa trưa, bữa tối sum họp gia đình hay đi cùng bạn bè: hãy gửi yêu cầu cho chúng tôi. Chúng tôi sẽ xác nhận qua điện thoại hoặc email.",
    groupNote: "Nhóm trên 12 người vui lòng gọi trực tiếp cho chúng tôi.",
    form: {
      cardTitle: "Yêu cầu đặt bàn",
      name: "Họ tên",
      phone: "Điện thoại",
      email: "Email (không bắt buộc)",
      date: "Ngày",
      dateHint: "Hôm nay đến 30 ngày tới.",
      time: "Giờ",
      timeHint: "Hằng ngày 12:00–21:30.",
      choose: "Vui lòng chọn",
      party: "Số người",
      partyHint: "1–12 người. Nhóm lớn hơn vui lòng gọi điện.",
      notes: "Ghi chú (không bắt buộc)",
      notesPlaceholder: "Dị ứng, ghế trẻ em, dịp đặc biệt …",
      submit: "Gửi yêu cầu",
      submitting: "Đang gửi…",
      successTitle: "Cảm ơn bạn!",
      successBody:
        "Yêu cầu đặt bàn của bạn đã được gửi. Chúng tôi sẽ xác nhận qua điện thoại hoặc email.",
      successNote: "Đây là yêu cầu, chưa phải đặt bàn cố định.",
      another: "Gửi yêu cầu khác",
      errorTitle: "Không thể gửi yêu cầu.",
      errorBody: "Vui lòng thử lại sau hoặc gọi trực tiếp cho chúng tôi.",
      callTitle: "Đặt bàn qua điện thoại:",
      privacyBefore: "Tôi đã đọc ",
      privacyLink: "chính sách quyền riêng tư",
      privacyAfter:
        " và đồng ý việc xử lý thông tin của tôi để xử lý yêu cầu đặt bàn.",
      errors: {
        name: "Vui lòng nhập họ tên (ít nhất 2 ký tự).",
        phone: "Vui lòng nhập số điện thoại hợp lệ.",
        email: "Vui lòng nhập email hợp lệ.",
        dateInvalid: "Vui lòng chọn ngày hợp lệ.",
        datePast: "Ngày đã chọn đã qua.",
        dateTooFar: "Chỉ có thể đặt trước tối đa 30 ngày.",
        timeInvalid: "Vui lòng chọn giờ.",
        timeOutsideHours: "Chúng tôi mở cửa hằng ngày từ 12:00 đến 22:00.",
        tooSoon: "Cần đặt trước ít nhất 2 giờ.",
        party:
          "Vui lòng chọn từ 1 đến 12 người. Nhóm lớn hơn vui lòng gọi điện.",
        notes: "Ghi chú tối đa 500 ký tự.",
        privacy: "Vui lòng đồng ý với chính sách quyền riêng tư.",
        honeypot: "Yêu cầu không hợp lệ.",
      },
    },
  },
};
