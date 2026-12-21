"use client";

import { useLanguage } from "@/components/language-provider";

function ItalyFlag() {
  return (
    <svg viewBox="0 0 18 12" width="18" height="12" aria-hidden="true">
      <rect width="6" height="12" fill="#009246" />
      <rect x="6" width="6" height="12" fill="#FFFFFF" />
      <rect x="12" width="6" height="12" fill="#CE2B37" />
    </svg>
  );
}

function UkFlag() {
  return (
    <svg viewBox="0 0 18 12" width="18" height="12" aria-hidden="true">
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#FFFFFF" strokeWidth="2.2" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#C8102E" strokeWidth="1.1" />
      <path d="M9 0 V12 M0 6 H18" stroke="#FFFFFF" strokeWidth="3.4" />
      <path d="M9 0 V12 M0 6 H18" stroke="#C8102E" strokeWidth="1.8" />
    </svg>
  );
}

export function FlagSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#0B1E38]/80 p-1 ${
        compact ? "" : ""
      }`}
      role="group"
      aria-label={locale === "it" ? "Lingua" : "Language"}
    >
      <button
        type="button"
        onClick={() => setLocale("it")}
        aria-pressed={locale === "it"}
        aria-label="Italiano"
        className={`flex h-7 w-8 items-center justify-center rounded-full transition ${
          locale === "it" ? "bg-[#10294C] ring-1 ring-[#60A5FA]" : "opacity-70 hover:opacity-100"
        }`}
      >
        <ItalyFlag />
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label="English"
        className={`flex h-7 w-8 items-center justify-center rounded-full transition ${
          locale === "en" ? "bg-[#10294C] ring-1 ring-[#60A5FA]" : "opacity-70 hover:opacity-100"
        }`}
      >
        <UkFlag />
      </button>
    </div>
  );
}
