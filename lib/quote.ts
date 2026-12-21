export type ServiceId = "bagni" | "cartongesso" | "cappotto" | "finiture" | "riparazioni";

export type QuoteConfig = {
  services: ServiceId[];
};

export const SERVICE_IDS: ServiceId[] = ["bagni", "cartongesso", "cappotto", "finiture", "riparazioni"];

export const DEFAULT_QUOTE: QuoteConfig = {
  services: ["bagni"],
};

export function isServiceId(value: string): value is ServiceId {
  return SERVICE_IDS.includes(value as ServiceId);
}
