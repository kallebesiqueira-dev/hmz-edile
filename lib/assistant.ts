import type { Locale } from "@/lib/i18n";

export type AssistantChip = "services" | "area" | "experience" | "quote" | "contact";
export type AssistantTopic = AssistantChip | "fallback";

const KEYWORDS: Record<AssistantTopic, string[]> = {
  services: [
    "serviz",
    "service",
    "bagn",
    "bathroom",
    "appartament",
    "apartment",
    "ristruttur",
    "renovat",
    "cartongesso",
    "drywall",
    "controsoffitt",
    "velett",
    "partition",
    "ceiling",
    "cappotto",
    "insulation",
    "thermal",
    "rasatura",
    "gesso",
    "pittura",
    "plaster",
    "paint",
    "skim",
    "umid",
    "infiltr",
    "crepe",
    "damp",
    "leak",
    "crack",
    "riparaz",
    "repair",
  ],
  area: ["milano", "milan", "provincia", "province", "zona", "area", "dove", "where"],
  experience: ["2015", "anni", "years", "esperienza", "experience", "abdelaziz", "impresa", "business"],
  quote: ["preventivo", "sopralluogo", "quote", "price", "prezzo", "costo", "inspection", "visit", "stima"],
  contact: ["telefono", "phone", "email", "whatsapp", "contatt", "contact", "chiam", "call", "366", "edilehmz"],
  fallback: [],
};

export function matchAssistantTopic(input: string): AssistantTopic {
  const text = input.trim().toLowerCase();
  if (!text) return "fallback";

  const order: AssistantChip[] = ["contact", "quote", "services", "area", "experience"];
  let best: AssistantChip | null = null;
  let bestScore = 0;
  for (const topic of order) {
    const score = KEYWORDS[topic].filter((keyword) => text.includes(keyword)).length;
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best ?? "fallback";
}

export function assistantWhatsappText(locale: Locale, context: string) {
  const trimmed = context.trim();
  if (locale === "it") {
    return trimmed
      ? `Buongiorno, sono HMZ s.r.l.s — Abdelaziz Mohamed. Vorrei un sopralluogo e un preventivo. ${trimmed}`
      : "Buongiorno, sono HMZ s.r.l.s — Abdelaziz Mohamed. Vorrei un sopralluogo e un preventivo.";
  }
  return trimmed
    ? `Hello, this is HMZ s.r.l.s — Abdelaziz Mohamed. I would like a site visit and a quote. ${trimmed}`
    : "Hello, this is HMZ s.r.l.s — Abdelaziz Mohamed. I would like a site visit and a quote.";
}
