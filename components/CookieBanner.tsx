"use client";

import { useEffect, useState } from "react";
import { readCookieConsent, writeCookieConsent, type CookieConsent } from "@/lib/cookieConsent";
import { useLocale } from "@/lib/i18n";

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
  const { copy } = useLocale();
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
              {copy.cookies.title}
            </p>
            <p id="cookie-banner-copy">{copy.cookies.body}</p>
          </div>
          <div className="cookie-banner-actions">
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => save({ necessary: true, statistics: true, preferences: true })}>
              {copy.cookies.acceptAll}
            </button>
            <button type="button" className="cookie-btn cookie-btn-secondary" onClick={() => save({ necessary: true, statistics: false, preferences: false })}>
              {copy.cookies.necessaryOnly}
            </button>
            <button type="button" className="cookie-btn cookie-btn-text" onClick={() => onPreferencesOpenChange(true)}>
              {copy.cookies.customize}
            </button>
          </div>
        </div>
      ) : null}

      {preferencesOpen ? (
        <div className="cookie-prefs-root" role="presentation">
          <button type="button" className="cookie-prefs-backdrop" aria-label={copy.cookies.closePrefs} onClick={() => onPreferencesOpenChange(false)} />
          <div className="cookie-prefs" role="dialog" aria-modal="true" aria-labelledby="cookie-prefs-title">
            <p className="cookie-banner-title" id="cookie-prefs-title">
              {copy.cookies.prefsTitle}
            </p>
            <p className="cookie-prefs-lead">{copy.cookies.prefsLead}</p>
            <label className="cookie-toggle is-locked">
              <span>
                <strong>{copy.cookies.necessaryTitle}</strong>
                <em>{copy.cookies.necessaryCopy}</em>
              </span>
              <input type="checkbox" checked readOnly disabled />
            </label>
            <label className="cookie-toggle">
              <span>
                <strong>{copy.cookies.statsTitle}</strong>
                <em>{copy.cookies.statsCopy}</em>
              </span>
              <input
                type="checkbox"
                checked={draft.statistics}
                onChange={(event) => setDraft((current) => ({ ...current, statistics: event.target.checked }))}
              />
            </label>
            <label className="cookie-toggle">
              <span>
                <strong>{copy.cookies.prefsCookieTitle}</strong>
                <em>{copy.cookies.prefsCookieCopy}</em>
              </span>
              <input
                type="checkbox"
                checked={draft.preferences}
                onChange={(event) => setDraft((current) => ({ ...current, preferences: event.target.checked }))}
              />
            </label>
            <button type="button" className="cookie-btn cookie-btn-primary cookie-prefs-save" onClick={() => save(draft)}>
              {copy.cookies.save}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
