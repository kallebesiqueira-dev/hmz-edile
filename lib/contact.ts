export const BUSINESS = {
  brand: "HMZ",
  brandLine: "EDILIZIA & FINITURE",
  legalName: "HMZ s.r.l.s — Abdelaziz Mohamed",
  company: "HMZ s.r.l.s",
  vat: "13028160961",
  owner: "Abdelaziz Mohamed",
  phoneDisplay: "+39 366 166 3347",
  phoneTel: "+393661663347",
  whatsapp: "https://wa.me/393661663347",
  email: "edilehmz@gmail.com",
  area: "Milano e provincia",
  sinceItaly: "2015",
  yearsInBusiness: "3",
  videoSrc: "/video/hero-work.mp4",
  videoPoster: "/images/hero-poster.jpg",
} as const;

export function whatsappHref(message: string) {
  return `${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject: string, body: string) {
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
