export const NAV_ITEMS = [
  { href: "#lavori", index: "01", label: "Lavori" },
  { href: "#servizi", index: "02", label: "Servizi" },
  { href: "#metodo", index: "03", label: "Metodo" },
  { href: "#azienda", index: "04", label: "Azienda" },
] as const;

export const SERVICES = [
  {
    index: "01",
    title: "Ristrutturazioni di bagni e appartamenti",
    body: "Interventi di ristrutturazione su bagni e interni.",
  },
  {
    index: "02",
    title: "Cartongesso: pareti, controsoffitti, velette",
    body: "Realizzazione di pareti, controsoffitti e velette in cartongesso.",
  },
  {
    index: "03",
    title: "Cappotto termico",
    body: "Isolamento termico delle superfici esterne (cappotto).",
  },
  {
    index: "04",
    title: "Rasatura, gesso finto, pittura",
    body: "Preparazione delle superfici, rasatura, gesso finto e tinteggiatura.",
  },
  {
    index: "05",
    title: "Riparazioni: umidità, infiltrazioni, crepe",
    body: "Interventi mirati su problemi di umidità, infiltrazioni e crepe.",
  },
] as const;

export const WORKS = [
  {
    id: "controsoffitto",
    src: "/images/service-cartongesso.jpg",
    alt: "Soffitto con velette e illuminazione dopo il lavoro di cartongesso",
    caption: "/ Strutture per controsoffitto",
    slot: "wide",
  },
  {
    id: "pareti",
    src: "/images/service-rasatura-pittura.jpg",
    alt: "Rasatura di una parete interna prima della finitura",
    caption: "/ Pareti in cartongesso",
    slot: "tall",
  },
  {
    id: "isolamento",
    src: "/images/service-cappotto-termico.jpg",
    alt: "Facciata in lavorazione per isolamento termico",
    caption: "/ Isolamento",
    slot: "top",
  },
  {
    id: "strutture",
    src: "/images/hero-poster.jpg",
    alt: "Interno residenziale durante le finiture",
    caption: "/ Strutture interne",
    slot: "bottom",
  },
] as const;

export const METHOD = [
  {
    index: "01",
    title: "Ascolto",
    body: "Confronto sulle esigenze e sul lavoro da realizzare.",
  },
  {
    index: "02",
    title: "Pianificazione",
    body: "Definizione dell'intervento e delle lavorazioni.",
  },
  {
    index: "03",
    title: "Lavoro in cantiere",
    body: "Realizzazione in cantiere degli interventi previsti.",
  },
] as const;

export type WorkItem = (typeof WORKS)[number];
