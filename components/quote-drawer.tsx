"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";
import { BUSINESS, mailtoHref, whatsappHref } from "@/lib/contact";
import { isServiceId, type QuoteConfig } from "@/lib/quote";

gsap.registerPlugin(useGSAP);

type Props = {
  open: boolean;
  config: QuoteConfig;
  onClose: () => void;
};

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  notes: string;
};

const EMPTY: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  notes: "",
};

export function QuoteDrawer({ open, config, onClose }: Props) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, open]);

  useEffect(() => {
    if (!open) setError(null);
  }, [open]);

  useGSAP(
    () => {
      if (!open || !rootRef.current) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.fromTo(rootRef.current.querySelector("aside"), { xPercent: 100 }, { xPercent: 0, duration: 0.55, ease: "power4.out" });
      gsap.from(rootRef.current.querySelectorAll("[data-drawer-field]"), {
        y: 18,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.4,
        delay: 0.12,
        ease: "power3.out",
      });
    },
    { dependencies: [open], scope: rootRef },
  );

  if (!open) return null;

  const selected = t.works.items.filter((item) => isServiceId(item.id) && config.services.includes(item.id));
  const summary = selected.length > 0 ? selected.map((item) => item.title).join(" · ") : t.quote.empty;

  function buildMessage() {
    const lines =
      locale === "it"
        ? [
            "Buongiorno, sono HMZ s.r.l.s — Abdelaziz Mohamed. Vorrei un sopralluogo e un preventivo.",
            `Servizi: ${selected.map((item) => item.title).join(", ") || "da definire"}`,
            form.firstName || form.lastName ? `Nome: ${`${form.firstName} ${form.lastName}`.trim()}` : "",
            form.phone ? `Telefono: ${form.phone}` : "",
            form.email ? `Email: ${form.email}` : "",
            form.city ? `Località: ${form.city}` : "",
            form.notes ? `Note: ${form.notes}` : "",
          ]
        : [
            "Hello, this is HMZ s.r.l.s — Abdelaziz Mohamed. I would like a site visit and a quote.",
            `Services: ${selected.map((item) => item.title).join(", ") || "to be defined"}`,
            form.firstName || form.lastName ? `Name: ${`${form.firstName} ${form.lastName}`.trim()}` : "",
            form.phone ? `Phone: ${form.phone}` : "",
            form.email ? `Email: ${form.email}` : "",
            form.city ? `Town: ${form.city}` : "",
            form.notes ? `Notes: ${form.notes}` : "",
          ];
    return lines.filter(Boolean).join("\n");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (selected.length === 0) {
      setError(t.drawer.required);
      return;
    }
    window.open(whatsappHref(buildMessage()), "_blank", "noopener,noreferrer");
  }

  return (
    <div ref={rootRef} className="fixed inset-0 z-[80] flex justify-end bg-[#071426]/78">
      <button type="button" className="h-full flex-1 cursor-default" aria-label={t.drawer.close} onClick={onClose} />
      <aside className="flex h-full w-full max-w-[460px] flex-col overflow-y-auto border-l border-white/14 bg-[#0B1E38] p-6 md:p-8">
        <div className="flex items-start justify-between gap-4" data-drawer-field>
          <div>
            <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.drawer.kicker}</p>
            <h2 className="display mt-2 text-3xl font-light leading-[1.16] text-white">{t.drawer.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="mono text-[11px] uppercase text-white">
            {t.drawer.close}
          </button>
        </div>
        <p className="mt-3 text-sm leading-6 text-[#DCE8F8]" data-drawer-field>
          {t.drawer.lead}
        </p>

        <div className="mt-6 rounded-3xl border border-white/14 bg-[#10294C] p-4" data-drawer-field>
          <p className="mono text-[10px] uppercase text-[#8FAAD0]">{t.drawer.summary}</p>
          <p className="mt-2 text-sm leading-6 text-[#DCE8F8]">{summary}</p>
        </div>

        <div className="mt-4 grid gap-2" data-drawer-field>
          <a
            href={whatsappHref(buildMessage())}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-5 py-3 text-center text-sm text-white"
          >
            {t.drawer.whatsapp}
          </a>
          <a href={`tel:${BUSINESS.phoneTel}`} className="rounded-full border border-white/20 px-5 py-3 text-center text-sm text-white">
            {t.drawer.phoneCta}
          </a>
          <a href={mailtoHref(t.drawer.title, buildMessage())} className="rounded-full border border-white/20 px-5 py-3 text-center text-sm text-white">
            {t.drawer.emailCta}
          </a>
        </div>

        <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
          {(
            [
              ["firstName", t.drawer.firstName],
              ["lastName", t.drawer.lastName],
              ["email", t.drawer.email],
              ["phone", t.drawer.phone],
              ["city", t.drawer.city],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block" data-drawer-field>
              <span className="mono text-[10px] uppercase text-[#8FAAD0]">{label}</span>
              <input
                value={form[key]}
                onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                className="mt-1 w-full rounded-2xl border border-white/14 bg-[#071426] px-3 py-2.5 text-white outline-none focus:border-[#60A5FA]"
              />
            </label>
          ))}
          <label className="block" data-drawer-field>
            <span className="mono text-[10px] uppercase text-[#8FAAD0]">{t.drawer.notes}</span>
            <textarea
              value={form.notes}
              onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
              rows={4}
              className="mt-1 w-full rounded-2xl border border-white/14 bg-[#071426] px-3 py-2.5 text-white outline-none focus:border-[#60A5FA]"
            />
          </label>
          {error ? <p className="text-xs text-[#60A5FA]">{error}</p> : null}
          <button
            type="submit"
            data-drawer-field
            className="w-full rounded-full bg-white px-5 py-3 text-sm font-medium text-[#071426]"
          >
            {t.drawer.submit}
          </button>
        </form>
      </aside>
    </div>
  );
}
