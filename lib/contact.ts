export const BUSINESS = {
  brand: "HMZ s.r.l.s",
  legalName: "HMZ s.r.l.s — Abdelaziz Mohamed",
  phoneDisplay: "+39 366 166 3347",
  phoneTel: "+393661663347",
  whatsapp: "https://wa.me/393661663347",
  email: "edilehmz@gmail.com",
} as const;

export function whatsappHref(message: string) {
  return `${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject: string, body: string) {
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
