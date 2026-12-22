"use client";

import { useState } from "react";
import { Company } from "@/components/company";
import { ContactModal } from "@/components/contact-modal";
import { CtaStrip } from "@/components/cta-strip";
import { Hero } from "@/components/hero";
import { LanguageProvider, useLanguage } from "@/components/language-provider";
import { Marquee } from "@/components/marquee";
import { Method } from "@/components/method";
import { PageMotion } from "@/components/page-motion";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WordStrip } from "@/components/word-strip";
import { Works } from "@/components/works";

export function HomePage() {
  return (
    <LanguageProvider>
      <HomePageContent />
    </LanguageProvider>
  );
}

function HomePageContent() {
  const { locale } = useLanguage();
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <SiteNav onContact={() => setContactOpen(true)} />
      <main className="page-stack">
        <Hero />
        <WordStrip />
        <Services />
        <Works />
        <Method />
        <Company />
        <Marquee />
        <CtaStrip />
      </main>
      <SiteFooter onContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <PageMotion key={locale} />
    </>
  );
}
