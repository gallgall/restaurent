export function toTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.startsWith("0") ? `tel:+49${digits.slice(1)}` : `tel:${digits}`;
}
