export type ServiceItem = {
  id: string;
  number: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
};

export const DEFAULT_SERVICE_IMAGE = {
  src: "/images/hmz/hmz-detail-wall-01.webp",
  alt: "Dettaglio di parete chiara con luce laterale, finitura HMZ",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "interni",
    number: "01",
    title: "Ristrutturazioni di interni",
    summary: "Ambienti ridisegnati a Milano e provincia, dal cantiere alla finitura.",
    image: "/images/hmz/hmz-project-interior-03.webp",
    alt: "Cantiere di ristrutturazione interna con pareti in cartongesso",
  },
  {
    id: "bagni",
    number: "02",
    title: "Bagni e appartamenti",
    summary: "Rifacimento di bagni e appartamenti, definito in sopralluogo.",
    image: "/images/hmz/hmz-bagno-01.webp",
    alt: "Bagno ristrutturato con rivestimenti chiari e box doccia",
  },
  {
    id: "cartongesso",
    number: "03",
    title: "Cartongesso",
    summary: "Pareti, controsoffitti e velette per spazi più chiari e ordinati.",
    image: "/images/hmz/hmz-cartongesso-01.webp",
    alt: "Parete in cartongesso in posa, con luce di cantiere",
  },
  {
    id: "finiture",
    number: "04",
    title: "Finiture e riparazioni",
    summary: "Rasatura, pittura e interventi su umidità, infiltrazioni e crepe.",
    image: "/images/hmz/hmz-finiture-01.webp",
    alt: "Parete in rasatura, passaggio dalla superficie grezza alla finitura",
  },
];
