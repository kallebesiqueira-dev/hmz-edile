"use client";

import { useLanguage } from "@/components/language-provider";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, copy, setLocale } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={copy.langSwitch}>
      <LangButton
        locale="it"
        active={locale === "it"}
        label={copy.langIt}
        onSelect={setLocale}
      />
      <LangButton
        locale="en"
        active={locale === "en"}
        label={copy.langEn}
        onSelect={setLocale}
      />
    </div>
  );
}

function LangButton({
  locale,
  active,
  label,
  onSelect,
}: {
  locale: Locale;
  active: boolean;
  label: string;
  onSelect: (locale: Locale) => void;
}) {
  return (
    <button
      className={`lang-btn${active ? " is-active" : ""}`}
      type="button"
      aria-pressed={active}
      aria-label={label}
      onClick={() => onSelect(locale)}
    >
      {locale === "it" ? <ItalianFlag /> : <UkFlag />}
      <span>{locale.toUpperCase()}</span>
    </button>
  );
}

function ItalianFlag() {
  return (
    <svg className="lang-flag" viewBox="0 0 18 12" aria-hidden="true">
      <rect width="6" height="12" fill="#009246" />
      <rect x="6" width="6" height="12" fill="#ffffff" />
      <rect x="12" width="6" height="12" fill="#ce2b37" />
    </svg>
  );
}

function UkFlag() {
  return (
    <svg className="lang-flag" viewBox="0 0 18 12" aria-hidden="true">
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#c8102e" strokeWidth="1.2" />
      <path d="M9 0 V12 M0 6 H18" stroke="#ffffff" strokeWidth="4" />
      <path d="M9 0 V12 M0 6 H18" stroke="#c8102e" strokeWidth="2.2" />
    </svg>
  );
}
