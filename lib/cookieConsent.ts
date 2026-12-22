export const COOKIE_CONSENT_KEY = "hmz-cookie-consent";

export type CookieConsent = {
  necessary: true;
  statistics: boolean;
  preferences: boolean;
};

export function readCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (typeof parsed.statistics !== "boolean" || typeof parsed.preferences !== "boolean") return null;
    return { necessary: true, statistics: parsed.statistics, preferences: parsed.preferences };
  } catch {
    return null;
  }
}

export function writeCookieConsent(consent: CookieConsent) {
  window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
}
