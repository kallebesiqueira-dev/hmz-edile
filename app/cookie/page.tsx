import Link from "next/link";
import { BUSINESS } from "@/lib/contact";

export const metadata = {
  title: `Cookie · ${BUSINESS.legalName}`,
};

export default function CookiePage() {
  return (
    <main className="site-shell py-16">
      <p className="kicker mb-4">Note legali</p>
      <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)] uppercase">Cookie</h1>
      <div className="mt-8 max-w-[62ch] space-y-4 text-[0.98rem] leading-relaxed text-[var(--muted)]">
        <p>
          Il sito di {BUSINESS.legalName} non installa cookie di profilazione né strumenti di analytics di terze parti.
        </p>
        <p>
          Possono essere usati solo cookie tecnici necessari al funzionamento delle pagine. I collegamenti a WhatsApp,
          telefono ed email aprono servizi esterni, soggetti alle rispettive informative.
        </p>
      </div>
      <Link href="/" className="pill-btn mt-10">
        Torna al sito
      </Link>
    </main>
  );
}
