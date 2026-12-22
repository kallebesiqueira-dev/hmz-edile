"use client";

import { useState } from "react";
import { CookieBanner } from "@/components/CookieBanner";
import { CompanySection } from "@/components/CompanySection";
import { ContactModal } from "@/components/ContactModal";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MethodSection } from "@/components/MethodSection";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";

export function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--panna)] text-ink">
      <Header onQuote={() => setQuoteOpen(true)} />
      <main className="site-shell flex flex-col gap-7 pb-6 pt-3 md:gap-8">
        <HeroSection onWorks={() => undefined} />
        <CompanySection />
        <ServicesSection />
        <ProjectsSection onOpenPhoto={setPhotoIndex} />
        <MethodSection />
        <ContactSection onQuote={() => setQuoteOpen(true)} />
      </main>
      <Footer onCookiePreferences={() => setCookiePrefsOpen(true)} />
      <ContactModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <PhotoLightbox index={photoIndex} onClose={() => setPhotoIndex(null)} onIndex={setPhotoIndex} />
      <CookieBanner preferencesOpen={cookiePrefsOpen} onPreferencesOpenChange={setCookiePrefsOpen} />
    </div>
  );
}
