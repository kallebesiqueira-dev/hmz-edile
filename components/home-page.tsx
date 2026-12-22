"use client";

import { useState } from "react";
import { Company } from "@/components/company";
import { ContactModal } from "@/components/contact-modal";
import { CtaStrip } from "@/components/cta-strip";
import { Hero } from "@/components/hero";
import { Method } from "@/components/method";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Works } from "@/components/works";

export function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <SiteNav onContact={() => setContactOpen(true)} />
      <main>
        <Hero />
        <Services />
        <Works />
        <Method />
        <Company />
        <CtaStrip onContact={() => setContactOpen(true)} />
      </main>
      <SiteFooter onContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
