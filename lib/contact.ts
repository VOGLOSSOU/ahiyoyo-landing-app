// Customer service contact details, used by the navbar and the support widget.
// Benin moved to 10-digit numbers (01 prefix) in 2024: the international form
// keeps the 01, i.e. +229 01 91 08 41 41.
export const SUPPORT_PHONE_DISPLAY = "01 91 08 41 41";
export const SUPPORT_PHONE_TEL = "tel:+2290191084141";
export const SUPPORT_WHATSAPP_NUMBER = "2290191084141";

export function whatsappUrl(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}${text}`;
}
