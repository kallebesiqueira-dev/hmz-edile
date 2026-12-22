"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { BUSINESS, whatsappHref } from "@/lib/contact";

type Props = {
  open: boolean;
  onClose: () => void;
};

const INTERVENTIONS = ["Ristrutturazioni", "Bagni", "Cartongesso", "Finiture"] as const;

export function ContactModal({ open, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [service, setService] = useState<(typeof INTERVENTIONS)[number]>("Ristrutturazioni");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, open]);

  useEffect(() => {
    if (!open) setSent(false);
  }, [open]);

  const message = [
    `Buongiorno, sono ${name || "un cliente"}.`,
    `Vorrei un sopralluogo e un preventivo per: ${service}.`,
    `Zona: ${BUSINESS.area}.`,
    phone ? `Telefono: ${phone}.` : "",
    email ? `Email: ${email}.` : "",
    notes ? `Lavoro: ${notes}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (!open || !mounted) return null;

  return createPortal(
    <div className="quote-drawer-root" role="presentation">
      <button type="button" className="quote-drawer-backdrop" aria-label="Chiudi" onClick={onClose} />
      <aside
        className="quote-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-drawer-title"
      >
        <div className="quote-drawer-top">
          <div className="quote-drawer-brand">
            <Image
              src="/images/hmz/hmz-logo-mark.png"
              alt="HMZ"
              width={760}
              height={531}
              className="h-7 w-auto object-contain"
              sizes="64px"
              quality={100}
            />
            <span>Preventivo</span>
          </div>
          <button type="button" className="quote-drawer-close" onClick={onClose} aria-label="Chiudi">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="quote-drawer-body">
          <h2 id="quote-drawer-title" className="quote-drawer-title">
            Richiedi un preventivo.
          </h2>
          <p className="quote-drawer-sub">Rispondiamo rapidamente per sopralluoghi a Milano e provincia.</p>

          {sent ? (
            <div className="quote-drawer-confirm">
              <p>Richiesta pronta.</p>
              <span>Si apre WhatsApp con i dati del lavoro. Se preferisci, chiama o scrivi direttamente.</span>
            </div>
          ) : (
            <form id="quote-form" className="quote-form" onSubmit={onSubmit}>
              <div className="quote-form-row">
                <label>
                  Nome e cognome
                  <input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
                </label>
                <label>
                  Telefono
                  <input
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </label>
              </div>
              <label>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </label>
              <fieldset>
                <legend>Tipo di intervento</legend>
                <div className="quote-chips">
                  {INTERVENTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`quote-chip ${service === item ? "is-active" : ""}`}
                      aria-pressed={service === item}
                      onClick={() => setService(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Zona</legend>
                <div className="quote-chips">
                  <button type="button" className="quote-chip is-active" aria-pressed="true">
                    {BUSINESS.area}
                  </button>
                </div>
              </fieldset>
              <label>
                Raccontaci il lavoro
                <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
              </label>
            </form>
          )}
        </div>

        {!sent ? (
          <div className="quote-drawer-action">
            <button type="submit" form="quote-form" className="quote-submit">
              Invia richiesta
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div className="quote-drawer-foot">
          <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
