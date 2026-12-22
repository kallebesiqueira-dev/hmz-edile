import Link from "next/link";
import { BUSINESS } from "@/lib/contact";

export const metadata = {
  title: `Privacy · ${BUSINESS.legalName}`,
};

export default function PrivacyPage() {
  return (
    <main className="site-shell py-16">
      <p className="kicker mb-4">Note legali</p>
      <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)] uppercase">Privacy</h1>
      <div className="mt-8 max-w-[62ch] space-y-4 text-[0.98rem] leading-relaxed text-[var(--muted)]">
        <p>
          Titolare del trattamento: {BUSINESS.legalName}. Area di lavoro: {BUSINESS.area}.
        </p>
        <p>
          I recapiti usati per rispondere alle richieste sono il telefono {BUSINESS.phoneDisplay} e l&apos;email{" "}
          {BUSINESS.email}. I dati inviati tramite WhatsApp, telefono o email servono solo a ricontattare il cliente e a
          preparare un sopralluogo o un preventivo.
        </p>
        <p>
          Questo sito non usa moduli con salvataggio su server proprio. La richiesta di preventivo apre WhatsApp o il
          client email del visitatore.
        </p>
        <p>
          Per esercitare i diritti sui dati personali scrivere a{" "}
          <a className="font-semibold text-ink underline" href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>
          .
        </p>
      </div>
      <Link href="/" className="pill-btn mt-10">
        Torna al sito
      </Link>
    </main>
  );
}
