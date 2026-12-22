"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { ModalShell } from "@/components/ModalShell";
import { SERVICES } from "@/data/services";
import { BUSINESS, mailtoHref, whatsappHref } from "@/lib/contact";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [service, setService] = useState(SERVICES[0]?.title ?? "Ristrutturazioni di interni");

  const message = [
    `Buongiorno, sono ${name || "un cliente"}.`,
    `Vorrei un sopralluogo e un preventivo per: ${service}.`,
    city ? `Comune: ${city}.` : "",
    phone ? `Telefono: ${phone}.` : "",
    notes ? `Note: ${notes}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  };

  return (
    <ModalShell open={open} title="Richiedi un preventivo" onClose={onClose}>
      <p className="mb-5 text-[0.95rem] leading-relaxed text-[var(--muted)]">
        Raccontaci il lavoro. Ti ricontattiamo per una proposta chiara, dopo il sopralluogo a {BUSINESS.area}. Nessun
        prezzo è indicato online.
      </p>
      <form className="grid gap-3" onSubmit={onSubmit}>
        <label className="grid gap-1 text-[0.82rem] font-semibold">
          Nome
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-2xl border border-[var(--hairline)] bg-white px-3 py-2.5 font-medium"
          />
        </label>
        <label className="grid gap-1 text-[0.82rem] font-semibold">
          Telefono
          <input
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="rounded-2xl border border-[var(--hairline)] bg-white px-3 py-2.5 font-medium"
          />
        </label>
        <label className="grid gap-1 text-[0.82rem] font-semibold">
          Comune
          <input
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="rounded-2xl border border-[var(--hairline)] bg-white px-3 py-2.5 font-medium"
          />
        </label>
        <label className="grid gap-1 text-[0.82rem] font-semibold">
          Servizio
          <select
            value={service}
            onChange={(event) => setService(event.target.value)}
            className="rounded-2xl border border-[var(--hairline)] bg-white px-3 py-2.5 font-medium"
          >
            {SERVICES.map((item) => (
              <option key={item.id}>{item.title}</option>
            ))}
            <option>Cappotto termico</option>
          </select>
        </label>
        <label className="grid gap-1 text-[0.82rem] font-semibold">
          Note sul lavoro
          <textarea
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            className="rounded-2xl border border-[var(--hairline)] bg-white px-3 py-2.5 font-medium"
          />
        </label>
        <button type="submit" className="pill-btn mt-2 w-full">
          Invia su WhatsApp
          <ArrowUpRight />
        </button>
      </form>
      <div className="mt-5 flex flex-col gap-2 text-[0.9rem]">
        <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-center gap-2 font-semibold">
          <Phone className="h-4 w-4" />
          Chiama {BUSINESS.phoneDisplay}
        </a>
        <a href={mailtoHref("Richiesta preventivo HMZ", message)} className="inline-flex items-center gap-2 font-semibold">
          <Mail className="h-4 w-4" />
          {BUSINESS.email}
        </a>
      </div>
    </ModalShell>
  );
}
