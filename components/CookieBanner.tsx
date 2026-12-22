"use client";

import { useEffect, useState } from "react";
import { readCookieConsent, writeCookieConsent, type CookieConsent } from "@/lib/cookieConsent";

type Props = {
  preferencesOpen: boolean;
  onPreferencesOpenChange: (open: boolean) => void;
};

const DEFAULT_DRAFT: CookieConsent = {
  necessary: true,
  statistics: false,
  preferences: false,
};

export function CookieBanner({ preferencesOpen, onPreferencesOpenChange }: Props) {
  const [ready, setReady] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [draft, setDraft] = useState<CookieConsent>(DEFAULT_DRAFT);

  useEffect(() => {
    const saved = readCookieConsent();
    setBannerVisible(!saved);
    if (saved) setDraft(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!preferencesOpen) return;
    const saved = readCookieConsent();
    setDraft(saved ?? DEFAULT_DRAFT);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onPreferencesOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPreferencesOpenChange, preferencesOpen]);

  const save = (consent: CookieConsent) => {
    writeCookieConsent(consent);
    setDraft(consent);
    setBannerVisible(false);
    onPreferencesOpenChange(false);
  };

  if (!ready) return null;

  return (
    <>
      {bannerVisible && !preferencesOpen ? (
        <div className="cookie-banner" role="dialog" aria-labelledby="cookie-banner-title" aria-describedby="cookie-banner-copy">
          <div className="cookie-banner-copy">
            <p id="cookie-banner-title" className="cookie-banner-title">
              Utilizziamo i cookie
            </p>
            <p id="cookie-banner-copy">
              Usiamo cookie tecnici necessari, sempre attivi per il funzionamento del sito. Con il tuo consenso possiamo
              usare anche cookie di statistica anonima e di preferenza. Puoi accettare tutti, continuare solo con i
              necessari oppure personalizzare la scelta.
            </p>
          </div>
          <div className="cookie-banner-actions">
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => save({ necessary: true, statistics: true, preferences: true })}>
              Accetta tutti
            </button>
            <button type="button" className="cookie-btn cookie-btn-secondary" onClick={() => save({ necessary: true, statistics: false, preferences: false })}>
              Solo necessari
            </button>
            <button type="button" className="cookie-btn cookie-btn-text" onClick={() => onPreferencesOpenChange(true)}>
              Personalizza
            </button>
          </div>
        </div>
      ) : null}

      {preferencesOpen ? (
        <div className="cookie-prefs-root" role="presentation">
          <button type="button" className="cookie-prefs-backdrop" aria-label="Chiudi preferenze cookie" onClick={() => onPreferencesOpenChange(false)} />
          <div className="cookie-prefs" role="dialog" aria-modal="true" aria-labelledby="cookie-prefs-title">
            <p className="cookie-banner-title" id="cookie-prefs-title">
              Preferenze cookie
            </p>
            <p className="cookie-prefs-lead">
              Scegli quali cookie facoltativi attivare. I cookie tecnici necessari restano sempre attivi.
            </p>
            <label className="cookie-toggle is-locked">
              <span>
                <strong>Cookie tecnici necessari</strong>
                <em>Sempre attivi. Servono al funzionamento delle pagine.</em>
              </span>
              <input type="checkbox" checked readOnly disabled />
            </label>
            <label className="cookie-toggle">
              <span>
                <strong>Statistiche anonime</strong>
                <em>Misurano in forma aggregata l’uso del sito, senza profilazione.</em>
              </span>
              <input
                type="checkbox"
                checked={draft.statistics}
                onChange={(event) => setDraft((current) => ({ ...current, statistics: event.target.checked }))}
              />
            </label>
            <label className="cookie-toggle">
              <span>
                <strong>Preferenze</strong>
                <em>Ricordano le scelte di visualizzazione espresse durante la visita.</em>
              </span>
              <input
                type="checkbox"
                checked={draft.preferences}
                onChange={(event) => setDraft((current) => ({ ...current, preferences: event.target.checked }))}
              />
            </label>
            <button type="button" className="cookie-btn cookie-btn-primary cookie-prefs-save" onClick={() => save(draft)}>
              Salva preferenze
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
