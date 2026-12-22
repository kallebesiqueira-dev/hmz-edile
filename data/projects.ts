export type ProjectPhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export const HERO_SLIDES = [
  {
    id: "01",
    cantiere: "04",
    src: "/images/hmz/hmz-hero-cantiere-01.webp",
    alt: "Cantiere HMZ: controsoffitto aperto con isolamento e struttura metallica",
    caption: "Controsoffitto e isolamento",
    objectPosition: "center 42%",
  },
  {
    id: "02",
    cantiere: "05",
    src: "/images/hmz/hmz-project-ceiling-02.webp",
    alt: "Posa di controsoffitto con struttura metallica e isolamento",
    caption: "Posa del controsoffitto",
    objectPosition: "center 38%",
  },
  {
    id: "03",
    cantiere: "06",
    src: "/images/hmz/hmz-project-interior-03.webp",
    alt: "Interni in ristrutturazione, corridoio con pareti in cartongesso",
    caption: "Interni in ristrutturazione",
    objectPosition: "center 48%",
  },
] as const;

export const FEATURED_PROJECT = {
  src: "/images/hmz/hmz-project-wall-01.webp",
  alt: "Parete in cartongesso con luce di finestra e ombre geometriche",
} as const;

export const CAROUSEL_ITEMS = [
  {
    src: "/images/hmz/hmz-project-wall-01.webp",
    alt: "Parete in cartongesso con luce di finestra e ombre geometriche",
    title: "Pareti e luce",
    subtitle: "Fase 01 · Cartongesso",
  },
  {
    src: "/images/hmz/hmz-hero-cantiere-01.webp",
    alt: "Cantiere HMZ: controsoffitto aperto con isolamento e struttura metallica",
    title: "Controsoffitto e isolamento",
    subtitle: "Fase 02 · Cantiere",
  },
  {
    src: "/images/hmz/hmz-cartongesso-01.webp",
    alt: "Parete in cartongesso in posa, con luce di cantiere",
    title: "Cartongesso",
    subtitle: "Fase 03 · Pareti",
  },
  {
    src: "/images/hmz/hmz-bagno-01.webp",
    alt: "Bagno ristrutturato con rivestimenti chiari e box doccia",
    title: "Bagno",
    subtitle: "Fase 04 · Bagni e appartamenti",
  },
  {
    src: "/images/hmz/hmz-detail-wall-01.webp",
    alt: "Dettaglio di parete chiara con luce laterale",
    title: "Dettaglio di finitura",
    subtitle: "Fase 05 · Superfici",
  },
  {
    src: "/images/hmz/hmz-project-ceiling-02.webp",
    alt: "Posa di controsoffitto con struttura metallica e isolamento",
    title: "Posa del controsoffitto",
    subtitle: "Fase 06 · Struttura",
  },
  {
    src: "/images/hmz/hmz-project-interior-03.webp",
    alt: "Interni in ristrutturazione, corridoio con pareti in cartongesso",
    title: "Interni",
    subtitle: "Fase 07 · Ristrutturazione",
  },
  {
    src: "/images/hmz/hmz-finiture-01.webp",
    alt: "Parete in rasatura, passaggio dalla superficie grezza alla finitura",
    title: "Finiture",
    subtitle: "Fase 08 · Rasatura",
  },
  {
    src: "/images/hmz/hmz-isolamento-01.webp",
    alt: "Cappotto termico in posa su parete esterna, con rasatura",
    title: "Isolamento",
    subtitle: "Fase 09 · Cappotto termico",
  },
] as const;

export const PROJECTS: ProjectPhoto[] = [
  {
    id: "hero-cantiere",
    src: "/images/hmz/hmz-hero-cantiere-01.webp",
    alt: "Cantiere HMZ: controsoffitto aperto con isolamento e struttura metallica",
    title: "Controsoffitto e isolamento",
    caption: "Cantiere interno, struttura a vista",
  },
  {
    id: "ceiling",
    src: "/images/hmz/hmz-project-ceiling-02.webp",
    alt: "Posa di controsoffitto con struttura metallica e isolamento",
    title: "Posa del controsoffitto",
    caption: "Cartongesso e isolamento in avanzamento",
  },
  {
    id: "interior",
    src: "/images/hmz/hmz-project-interior-03.webp",
    alt: "Interni in ristrutturazione, corridoio con pareti in cartongesso",
    title: "Ristrutturazione di interni",
    caption: "Ambienti ridistribuiti, pronti alla finitura",
  },
  {
    id: "wall",
    src: "/images/hmz/hmz-project-wall-01.webp",
    alt: "Parete in cartongesso con luce di finestra e ombre geometriche",
    title: "Pareti e luce",
    caption: "Cartongesso posato, luce di cantiere",
  },
  {
    id: "detail-wall",
    src: "/images/hmz/hmz-detail-wall-01.webp",
    alt: "Dettaglio di parete chiara con luce laterale",
    title: "Dettaglio di finitura",
    caption: "Superficie pronta, luce radente",
  },
  {
    id: "bagno",
    src: "/images/hmz/hmz-bagno-01.webp",
    alt: "Bagno ristrutturato con rivestimenti chiari e box doccia",
    title: "Bagni e appartamenti",
    caption: "Bagno finito, luce naturale",
  },
  {
    id: "cartongesso",
    src: "/images/hmz/hmz-cartongesso-01.webp",
    alt: "Parete in cartongesso in posa, con luce di cantiere",
    title: "Cartongesso",
    caption: "Parete divisoria in posa",
  },
  {
    id: "finiture",
    src: "/images/hmz/hmz-finiture-01.webp",
    alt: "Parete in rasatura, passaggio dalla superficie grezza alla finitura",
    title: "Finiture e riparazioni",
    caption: "Rasatura in corso",
  },
  {
    id: "isolamento",
    src: "/images/hmz/hmz-isolamento-01.webp",
    alt: "Cappotto termico in posa su parete esterna, con rasatura",
    title: "Cappotto termico",
    caption: "Isolamento esterno e finitura",
  },
];
