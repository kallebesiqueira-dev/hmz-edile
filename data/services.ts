export type ServiceItem = {
  id: string;
  number: string;
  title: string;
  summary: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: "interni",
    number: "01",
    title: "Ristrutturazioni di interni",
    summary: "Ambienti ridisegnati a Milano e provincia, dal cantiere alla finitura.",
  },
  {
    id: "bagni",
    number: "02",
    title: "Bagni e appartamenti",
    summary: "Rifacimento di bagni e appartamenti, definito in sopralluogo.",
  },
  {
    id: "cartongesso",
    number: "03",
    title: "Cartongesso",
    summary: "Pareti, controsoffitti e velette per spazi più chiari e ordinati.",
  },
  {
    id: "finiture",
    number: "04",
    title: "Finiture e riparazioni",
    summary: "Rasatura, pittura e interventi su umidità, infiltrazioni e crepe.",
  },
];
