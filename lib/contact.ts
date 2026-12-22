export const BUSINESS = {
  brand: "HMZ",
  brandFull: "HMZ Edilizia · Finiture",
  legalName: "HMZ s.r.l.s — Abdelaziz Mohamed",
  phoneDisplay: "+39 366 166 3347",
  phoneTel: "+393661663347",
  whatsapp: "https://wa.me/393661663347",
  email: "edilehmz@gmail.com",
  area: "Milano e provincia",
  inItalySince: "2015",
  yearsInBusiness: "3",
} as const;

export function whatsappHref(message: string) {
  return `${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject: string, body: string) {
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const CONTACT_MESSAGE =
  "Buongiorno, vorrei parlare di un lavoro di edilizia o finiture.";
