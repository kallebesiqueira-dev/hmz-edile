"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/language-provider";
import { BUSINESS, mailtoHref, whatsappHref } from "@/lib/contact";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: ContactModalProps) {
  const { copy } = useLanguage();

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
        <button className="dialog-close" type="button" aria-label={copy.contactClose} onClick={onClose}>
          ×
        </button>
        <h2 id="contact-title">{copy.ctaTalk}</h2>
        <p>{copy.contactLead}</p>
        <div className="contact-actions">
          <a href={`tel:${BUSINESS.phoneTel}`}>
            {copy.phone} <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <a href={whatsappHref(copy.contactMessage)} target="_blank" rel="noreferrer">
            WhatsApp <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <a href={mailtoHref(copy.contactSubject, copy.contactMessage)}>
            {copy.email} <span>{BUSINESS.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
