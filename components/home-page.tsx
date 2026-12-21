"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AssistantWidget } from "@/components/assistant-widget";
import { HeroVideo } from "@/components/hero-video";
import { ManifestoStrip } from "@/components/manifesto-strip";
import { MethodChapters } from "@/components/method-chapters";
import { QuoteConfigurator } from "@/components/quote-configurator";
import { QuoteDrawer } from "@/components/quote-drawer";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WorksGallery } from "@/components/works-gallery";
import { useLanguage } from "@/components/language-provider";
import { DEFAULT_QUOTE, type QuoteConfig } from "@/lib/quote";

export function HomePage() {
  const { locale, t } = useLanguage();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [config, setConfig] = useState<QuoteConfig>(DEFAULT_QUOTE);

  useEffect(() => {
    document.title = t.metaTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.metaDescription);
  }, [t.metaDescription, t.metaTitle]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [locale]);

  return (
    <div className="min-h-screen bg-[#030913] p-2 text-[#DCE8F8] sm:p-3 md:p-4 lg:p-5">
      <SiteNav onQuote={() => setQuoteOpen(true)} />
      <div className="relative mx-auto max-w-[1440px] overflow-clip rounded-[20px] border border-white/12 bg-[#071426] shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:rounded-[28px]">
        <HeroVideo />
        <ManifestoStrip />
        <WorksGallery />
        <MethodChapters />
        <QuoteConfigurator config={config} onChange={setConfig} onRequest={() => setQuoteOpen(true)} />
        <SiteFooter onQuote={() => setQuoteOpen(true)} />
      </div>
      <QuoteDrawer open={quoteOpen} config={config} onClose={() => setQuoteOpen(false)} />
      <AssistantWidget />
    </div>
  );
}
