"use client";

import { useState } from "react";
import { CompanySection } from "@/components/CompanySection";
import { ContactModal } from "@/components/ContactModal";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MethodSection } from "@/components/MethodSection";
import { ProjectsLightbox } from "@/components/ProjectsLightbox";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ServicesSection } from "@/components/ServicesSection";

export function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--panna)] text-ink">
      <Header onQuote={() => setQuoteOpen(true)} />
      <main className="site-shell flex flex-col gap-7 pb-6 pt-3 md:gap-8">
        <HeroSection onWorks={() => undefined} />
        <ServicesSection />
        <ProjectsSection onOpenGallery={() => setGalleryOpen(true)} />
        <ProjectsShowcase onOpenGallery={() => setGalleryOpen(true)} />
        <MethodSection />
        <CompanySection />
        <ContactSection onQuote={() => setQuoteOpen(true)} />
      </main>
      <Footer />
      <ContactModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <ProjectsLightbox open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </div>
  );
}
