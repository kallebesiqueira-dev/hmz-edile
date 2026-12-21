"use client";

import { useState } from "react";
import { ConstructionSequence } from "@/components/construction-sequence";
import { ManifestoStrip } from "@/components/manifesto-strip";
import { MethodChapters } from "@/components/method-chapters";
import { QuoteConfigurator } from "@/components/quote-configurator";
import { QuoteDrawer } from "@/components/quote-drawer";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WorksGallery } from "@/components/works-gallery";
import { DEFAULT_QUOTE, type QuoteConfig } from "@/lib/quote";

export function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [config, setConfig] = useState<QuoteConfig>(DEFAULT_QUOTE);

  return (
    <div className="min-h-screen bg-[#061121] text-[#DCE8F8]">
      <SiteNav onQuote={() => setQuoteOpen(true)} />
      <ConstructionSequence />
      <ManifestoStrip />
      <WorksGallery />
      <MethodChapters />
      <QuoteConfigurator config={config} onChange={setConfig} onRequest={() => setQuoteOpen(true)} />
      <SiteFooter onQuote={() => setQuoteOpen(true)} />
      <QuoteDrawer open={quoteOpen} config={config} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
