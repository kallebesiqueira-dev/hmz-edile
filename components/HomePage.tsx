"use client";

import { useState } from "react";
import { CompanyModal } from "@/components/CompanyModal";
import { ContactModal } from "@/components/ContactModal";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MethodSection } from "@/components/MethodSection";
import { ProjectsLightbox } from "@/components/ProjectsLightbox";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { VideoModal } from "@/components/VideoModal";

export function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--panna)] text-ink">
      <Header onQuote={() => setQuoteOpen(true)} onCompany={() => setCompanyOpen(true)} />
      <main className="site-shell flex flex-col gap-7 pb-6 pt-3 md:gap-8">
        <HeroSection onWorks={() => undefined} onWatch={() => setVideoOpen(true)} />
        <ServicesSection />
        <ProjectsSection onOpenGallery={() => setGalleryOpen(true)} />
        <MethodSection />
        <ContactSection onQuote={() => setQuoteOpen(true)} />
      </main>
      <Footer onCompany={() => setCompanyOpen(true)} />
      <ContactModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <ProjectsLightbox open={galleryOpen} onClose={() => setGalleryOpen(false)} />
      <CompanyModal open={companyOpen} onClose={() => setCompanyOpen(false)} />
    </div>
  );
}
