"use client";

import { useEffect } from "react";
import { BUSINESS, CONTACT_MESSAGE, mailtoHref, whatsappHref } from "@/lib/contact";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={onClose}>
      <div className="dialog contact-dialog" onClick={(event) => event.stopPropagation()}>
        <button className="dialog-close" type="button" aria-label="Chiudi contatto" onClick={onClose}>
          ×
        </button>
        <h2 id="contact-title">Parliamone.</h2>
        <p>
          Per un sopralluogo a {BUSINESS.area} chiama, scrivi su WhatsApp o manda una email.{" "}
          {BUSINESS.legalName}.
        </p>
        <div className="contact-actions">
          <a href={`tel:${BUSINESS.phoneTel}`}>
            Telefono <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <a href={whatsappHref(CONTACT_MESSAGE)} target="_blank" rel="noreferrer">
            WhatsApp <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <a href={mailtoHref("Richiesta di contatto HMZ", CONTACT_MESSAGE)}>
            Email <span>{BUSINESS.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
