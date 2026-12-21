export type InterventionId = "nuova" | "risto" | "energia" | "commerciale";
export type FinishId = "tecnico" | "arch" | "premium";
export type ModuleId = "bim" | "a4" | "pv" | "pratiche";

export type QuoteConfig = {
  intervention: InterventionId;
  area: number;
  finish: FinishId;
  modules: ModuleId[];
};

export type QuoteResult = {
  min: number;
  max: number;
  months: number;
  energyClass: string;
};

const BASE_RATE: Record<InterventionId, { min: number; max: number; months: number }> = {
  nuova: { min: 1850, max: 2480, months: 14 },
  risto: { min: 1280, max: 1860, months: 11 },
  energia: { min: 420, max: 860, months: 6 },
  commerciale: { min: 1620, max: 2240, months: 13 },
};

const FINISH_FACTOR: Record<FinishId, number> = {
  tecnico: 0.92,
  arch: 1.08,
  premium: 1.28,
};

const MODULE_FACTOR: Record<ModuleId, number> = {
  bim: 0.04,
  a4: 0.08,
  pv: 0.06,
  pratiche: 0.035,
};

export const DEFAULT_QUOTE: QuoteConfig = {
  intervention: "nuova",
  area: 420,
  finish: "arch",
  modules: ["bim", "a4"],
};

export function computeQuote(config: QuoteConfig): QuoteResult {
  const base = BASE_RATE[config.intervention];
  const finish = FINISH_FACTOR[config.finish];
  const moduleFactor = config.modules.reduce((sum, id) => sum + MODULE_FACTOR[id], 0);
  const scale = finish * (1 + moduleFactor);
  const min = Math.round((base.min * config.area * scale) / 1000) * 1000;
  const max = Math.round((base.max * config.area * scale) / 1000) * 1000;
  const months = Math.max(
    4,
    Math.round(base.months + config.area / 280 + (config.finish === "premium" ? 2 : 0)),
  );

  let energyClass = "B";
  if (config.modules.includes("a4") || config.finish === "premium") energyClass = "A4";
  else if (config.intervention === "energia") energyClass = "A2";
  else if (config.finish === "arch") energyClass = "A1";

  return { min, max, months, energyClass };
}

export function formatEuro(value: number, locale: "it" | "en") {
  return new Intl.NumberFormat(locale === "it" ? "it-IT" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}
