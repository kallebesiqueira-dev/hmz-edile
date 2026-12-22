"use client";

import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { BUSINESS } from "@/lib/contact";
import { useLocale } from "@/lib/i18n";

function LegalShell({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  const { copy } = useLocale();

  return (
    <main className="site-shell py-16">
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="kicker">{copy.legal.kicker}</p>
        <LanguageSwitch />
      </div>
      <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)] uppercase">{title}</h1>
      <div className="mt-8 max-w-[62ch] space-y-4 text-[0.98rem] leading-relaxed text-[var(--muted)]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>
            {paragraph.includes(BUSINESS.email) ? (
              <>
                {paragraph.split(BUSINESS.email)[0]}
                <a className="font-semibold text-ink underline" href={`mailto:${BUSINESS.email}`}>
                  {BUSINESS.email}
                </a>
                {paragraph.split(BUSINESS.email)[1]}
              </>
            ) : (
              paragraph
            )}
          </p>
        ))}
      </div>
      <Link href="/" className="pill-btn mt-10">
        {copy.legal.back}
      </Link>
    </main>
  );
}

export function PrivacyContent() {
  const { copy } = useLocale();
  return <LegalShell title={copy.legal.privacyTitle} paragraphs={copy.legal.privacy} />;
}

export function CookieContent() {
  const { copy } = useLocale();
  return <LegalShell title={copy.legal.cookieTitle} paragraphs={copy.legal.cookies} />;
}
