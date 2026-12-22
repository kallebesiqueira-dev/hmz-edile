"use client";

import { useLocale, type Locale } from "@/lib/i18n";

function FlagItaly() {
  return (
    <svg className="lang-flag" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <rect width="6" height="12" fill="#009246" />
      <rect x="6" width="6" height="12" fill="#FFFFFF" />
      <rect x="12" width="6" height="12" fill="#CE2B37" />
    </svg>
  );
}

function FlagUnitedKingdom() {
  return (
    <svg className="lang-flag" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#FFFFFF" strokeWidth="2.4" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M9 0 V12 M0 6 H18" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M9 0 V12 M0 6 H18" stroke="#C8102E" strokeWidth="2.2" />
    </svg>
  );
}

const OPTIONS: { locale: Locale; code: string; Flag: typeof FlagItaly }[] = [
  { locale: "it", code: "IT", Flag: FlagItaly },
  { locale: "en", code: "EN", Flag: FlagUnitedKingdom },
];

export function LanguageSwitch() {
  const { locale, setLocale, copy } = useLocale();

  return (
    <div className="lang-switch" role="group" aria-label={copy.nav.language}>
      {OPTIONS.map(({ locale: option, code, Flag }) => {
        const active = locale === option;
        return (
          <button
            key={option}
            type="button"
            className={`lang-switch-btn ${active ? "is-active" : ""}`}
            aria-pressed={active}
            onClick={() => setLocale(option)}
          >
            <Flag />
            <span>{code}</span>
          </button>
        );
      })}
    </div>
  );
}
