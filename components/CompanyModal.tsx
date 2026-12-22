"use client";

import { ModalShell } from "@/components/ModalShell";
import { BUSINESS } from "@/lib/contact";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function CompanyModal({ open, onClose }: Props) {
  return (
    <ModalShell open={open} title="Azienda" onClose={onClose}>
      <p className="text-[1.05rem] font-extrabold tracking-[-0.03em]">{BUSINESS.legalName}</p>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--muted)]">
        Lavori residenziali a {BUSINESS.area}: ristrutturazioni di interni, bagni e appartamenti, cartongesso, cappotto
        termico, finiture e riparazioni. {BUSINESS.owner} è in Italia dal {BUSINESS.sinceItaly}. L&apos;impresa opera da{" "}
        {BUSINESS.yearsInBusiness} anni.
      </p>
      <dl className="mt-5 grid gap-3 text-[0.92rem]">
        <div>
          <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink/50">Area</dt>
          <dd>{BUSINESS.area}</dd>
        </div>
        <div>
          <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink/50">Telefono</dt>
          <dd>
            <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
          </dd>
        </div>
        <div>
          <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink/50">Email</dt>
          <dd>
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </dd>
        </div>
      </dl>
    </ModalShell>
  );
}
