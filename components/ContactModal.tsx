"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { QuoteSelect } from "@/components/QuoteSelect";
import { BUSINESS, whatsappHref } from "@/lib/contact";
import { useLocale } from "@/lib/i18n";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: Props) {
  const { copy } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [place, setPlace] = useState("");
  const [service, setService] = useState("renovations");
  const [zone, setZone] = useState("milan-province");
  const [openSelect, setOpenSelect] = useState<"service" | "zone" | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openSelect) {
        setOpenSelect(null);
        return;
      }
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, open, openSelect]);

  useEffect(() => {
    if (!open) {
      setSent(false);
      setOpenSelect(null);
    }
  }, [open]);

  const serviceLabel = copy.quote.interventions.find((item) => item.id === service)?.label ?? service;
  const zoneLabel = copy.quote.zones.find((item) => item.id === zone)?.label ?? zone;
  const placeLabel = place.trim();
  const zoneLine = placeLabel
    ? `${copy.quote.message.zone} ${zoneLabel}, ${placeLabel}.`
    : `${copy.quote.message.zone} ${zoneLabel}.`;

  const message = [
    `${copy.quote.message.hello} ${name || copy.quote.message.client}.`,
    `${copy.quote.message.visit} ${serviceLabel}.`,
    zoneLine,
    phone ? `${copy.quote.message.phone} ${phone}.` : "",
    email ? `${copy.quote.message.email} ${email}.` : "",
    notes ? `${copy.quote.message.work} ${notes}` : "",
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
      <button type="button" className="quote-drawer-backdrop" aria-label={copy.quote.close} onClick={onClose} />
      <aside className="quote-drawer" role="dialog" aria-modal="true" aria-labelledby="quote-drawer-title">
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
            <span>{copy.quote.brand}</span>
          </div>
          <button type="button" className="quote-drawer-close" onClick={onClose} aria-label={copy.quote.close}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="quote-drawer-body">
          <h2 id="quote-drawer-title" className="quote-drawer-title">
            {copy.quote.title}
          </h2>
          <p className="quote-drawer-sub">{copy.quote.sub}</p>

          {sent ? (
            <div className="quote-drawer-confirm">
              <p>{copy.quote.sentTitle}</p>
              <span>{copy.quote.sentCopy}</span>
            </div>
          ) : (
            <form id="quote-form" className="quote-form" onSubmit={onSubmit}>
              <div className="quote-form-row">
                <label className="quote-field">
                  <span className="quote-field-label">{copy.quote.name}</span>
                  <input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
                </label>
                <label className="quote-field">
                  <span className="quote-field-label">{copy.quote.phone}</span>
                  <input
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </label>
              </div>
              <label className="quote-field">
                <span className="quote-field-label">{copy.quote.email}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </label>
              <div className="quote-form-row">
                <QuoteSelect
                  label={copy.quote.intervention}
                  value={service}
                  options={copy.quote.interventions}
                  open={openSelect === "service"}
                  onOpenChange={(next) => setOpenSelect(next ? "service" : null)}
                  onChange={setService}
                />
                <QuoteSelect
                  label={copy.quote.zone}
                  value={zone}
                  options={copy.quote.zones}
                  open={openSelect === "zone"}
                  onOpenChange={(next) => setOpenSelect(next ? "zone" : null)}
                  onChange={setZone}
                />
              </div>
              <label className="quote-field">
                <span className="quote-field-label">{copy.quote.place}</span>
                <input
                  required={zone === copy.quote.otherZone}
                  value={place}
                  onChange={(event) => setPlace(event.target.value)}
                  autoComplete="address-level2"
                  placeholder={copy.quote.placePlaceholder}
                />
              </label>
              <label className="quote-field">
                <span className="quote-field-label">{copy.quote.notes}</span>
                <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
              </label>
            </form>
          )}
        </div>

        {!sent ? (
          <div className="quote-drawer-action">
            <button type="submit" form="quote-form" className="quote-submit">
              {copy.quote.submit}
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
