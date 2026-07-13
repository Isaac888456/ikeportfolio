/**
 * Build a click-to-chat WhatsApp URL from a phone number.
 * Accepts numbers with spaces, dashes, or a leading "+"; strips to digits.
 */
export function buildWhatsappLink(number: string, text?: string): string {
  const digits = number.replace(/[^\d]/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Keyless Google Maps embed URL for an iframe (no API key required). */
export function buildMapsEmbedUrl(location: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    location
  )}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
}
