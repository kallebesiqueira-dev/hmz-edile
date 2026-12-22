"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { BUSINESS } from "@/lib/contact";

export type Locale = "it" | "en";

export const LOCALE_STORAGE_KEY = "hmz-locale";

export type ServiceCopy = {
  id: string;
  number: string;
  title: string;
  summary: string;
};

export type SlideCopy = {
  alt: string;
  caption: string;
};

export type WorkCopy = {
  alt: string;
  title: string;
  subtitle: string;
};

export type Copy = {
  nav: {
    about: string;
    services: string;
    work: string;
    process: string;
    quote: string;
    openMenu: string;
    closeMenu: string;
    main: string;
    mobile: string;
    menu: string;
    language: string;
  };
  hero: {
    label: string;
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
    cta: string;
    site: string;
    phases: string;
    goToPhase: string;
    slides: SlideCopy[];
  };
  about: {
    kicker: string;
    story: string;
    breaksAfter: string[];
    keepTogether: [string, string][];
  };
  services: {
    kicker: string;
    line1: string;
    line2: string;
    previous: string;
    next: string;
    items: ServiceCopy[];
  };
  works: {
    kicker: string;
    line1: string;
    line2: string;
    lead: string;
    items: WorkCopy[];
  };
  method: {
    kicker: string;
    line1: string;
    line2: string;
    steps: { number: string; title: string; body: string }[];
  };
  cta: {
    line1: string;
    line2: string;
    copy: [string, string, string];
  };
  quote: {
    close: string;
    brand: string;
    title: string;
    sub: string;
    sentTitle: string;
    sentCopy: string;
    name: string;
    phone: string;
    email: string;
    intervention: string;
    zone: string;
    place: string;
    placePlaceholder: string;
    notes: string;
    submit: string;
    interventions: { id: string; label: string }[];
    zones: { id: string; label: string }[];
    otherZone: string;
    message: {
      hello: string;
      client: string;
      visit: string;
      zone: string;
      phone: string;
      email: string;
      work: string;
    };
  };
  footer: {
    tagline: string;
    navigate: string;
    contacts: string;
    notes: string;
    backToTop: string;
    area: string;
  };
  cookies: {
    title: string;
    body: string;
    acceptAll: string;
    necessaryOnly: string;
    customize: string;
    closePrefs: string;
    prefsTitle: string;
    prefsLead: string;
    necessaryTitle: string;
    necessaryCopy: string;
    statsTitle: string;
    statsCopy: string;
    prefsCookieTitle: string;
    prefsCookieCopy: string;
    save: string;
  };
  lightbox: {
    close: string;
    previous: string;
    next: string;
  };
  brandHome: string;
  legal: {
    kicker: string;
    back: string;
    privacyTitle: string;
    privacy: string[];
    cookieTitle: string;
    cookies: string[];
  };
};

const COPY: Record<Locale, Copy> = {
  it: {
    nav: {
      about: "Chi siamo",
      services: "Servizi",
      work: "Lavori",
      process: "Metodo",
      quote: "Richiedi un preventivo",
      openMenu: "Apri navigazione",
      closeMenu: "Chiudi navigazione",
      main: "Principale",
      mobile: "Mobile",
      menu: "Menu",
      language: "Lingua",
    },
    hero: {
      label: "Presentazione HMZ",
      eyebrow: "Ristrutturazioni / Interni / Finiture",
      line1: "Case. Bagni.",
      line2: "Interni.",
      line3: "Fatti bene",
      cta: "Scopri i nostri lavori",
      site: "Cantiere",
      phases: "Fasi del cantiere",
      goToPhase: "Vai alla fase",
      slides: [
        {
          alt: "Cantiere HMZ: controsoffitto aperto con isolamento e struttura metallica",
          caption: "Struttura e isolamento",
        },
        {
          alt: "Parete in cartongesso in posa, con luce di cantiere",
          caption: "Cartongesso e pareti",
        },
        {
          alt: "Bagno ristrutturato con rivestimenti chiari e box doccia",
          caption: "Finiture e interni",
        },
      ],
    },
    about: {
      kicker: "Chi siamo",
      story: `HMZ s.r.l.s, guidata da ${BUSINESS.owner}, lavora nell’edilizia in Italia dal ${BUSINESS.sinceItaly} ed è impresa da ${BUSINESS.yearsInBusiness} anni a ${BUSINESS.area}, seguendo ogni ristrutturazione dal cantiere alle finiture con cura artigianale.`,
      breaksAfter: ["nell’edilizia", "provincia,"],
      keepTogether: [["alle", "finiture"]],
    },
    services: {
      kicker: "Servizi",
      line1: "Dove possiamo",
      line2: "intervenire",
      previous: "Servizio precedente",
      next: "Servizio successivo",
      items: [
        {
          id: "interni",
          number: "01",
          title: "Ristrutturazioni di interni",
          summary: "Ambienti ridisegnati a Milano e provincia, dal cantiere alla finitura.",
        },
        {
          id: "bagni",
          number: "02",
          title: "Bagni e appartamenti",
          summary: "Rifacimento di bagni e appartamenti, definito in sopralluogo.",
        },
        {
          id: "cartongesso",
          number: "03",
          title: "Cartongesso",
          summary: "Pareti, controsoffitti e velette per spazi più chiari e ordinati.",
        },
        {
          id: "finiture",
          number: "04",
          title: "Finiture e riparazioni",
          summary: "Rasatura, pittura e interventi su umidità, infiltrazioni e crepe.",
        },
      ],
    },
    works: {
      kicker: "Cantieri",
      line1: "Il lavoro.",
      line2: "Passo dopo passo",
      lead: "Ogni cantiere è seguito con ordine: struttura, cartongesso e finitura. Le fotografie mostrano lavori reali di HMZ.",
      items: [
        {
          alt: "Parete in cartongesso con luce di finestra e ombre geometriche",
          title: "Pareti e luce",
          subtitle: "Fase 01 · Cartongesso",
        },
        {
          alt: "Cantiere HMZ: controsoffitto aperto con isolamento e struttura metallica",
          title: "Controsoffitto e isolamento",
          subtitle: "Fase 02 · Cantiere",
        },
        {
          alt: "Parete in cartongesso in posa, con luce di cantiere",
          title: "Cartongesso",
          subtitle: "Fase 03 · Pareti",
        },
        {
          alt: "Bagno ristrutturato con rivestimenti chiari e box doccia",
          title: "Bagno",
          subtitle: "Fase 04 · Bagni e appartamenti",
        },
        {
          alt: "Dettaglio di parete chiara con luce laterale",
          title: "Dettaglio di finitura",
          subtitle: "Fase 05 · Superfici",
        },
        {
          alt: "Posa di controsoffitto con struttura metallica e isolamento",
          title: "Posa del controsoffitto",
          subtitle: "Fase 06 · Struttura",
        },
        {
          alt: "Interni in ristrutturazione, corridoio con pareti in cartongesso",
          title: "Interni",
          subtitle: "Fase 07 · Ristrutturazione",
        },
        {
          alt: "Parete in rasatura, passaggio dalla superficie grezza alla finitura",
          title: "Finiture",
          subtitle: "Fase 08 · Rasatura",
        },
        {
          alt: "Cappotto termico in posa su parete esterna, con rasatura",
          title: "Isolamento",
          subtitle: "Fase 09 · Cappotto termico",
        },
      ],
    },
    method: {
      kicker: "Il nostro metodo",
      line1: "Un percorso",
      line2: "chiaro",
      steps: [
        {
          number: "01",
          title: "Ascolto",
          body: "In sopralluogo a Milano e provincia capiamo esigenze, spazi e obiettivi.",
        },
        {
          number: "02",
          title: "Pianificazione",
          body: "Definiamo interventi, materiali e tempi, con un preventivo chiaro dopo il sopralluogo.",
        },
        {
          number: "03",
          title: "Realizzazione",
          body: "Seguiamo il lavoro fino alla consegna, con un solo riferimento: Abdelaziz Mohamed.",
        },
      ],
    },
    cta: {
      line1: "Hai un lavoro",
      line2: "da fare",
      copy: ["Raccontaci il tuo progetto.", "Ti ricontattiamo per una proposta", "chiara e senza impegno."],
    },
    quote: {
      close: "Chiudi",
      brand: "Preventivo",
      title: "Richiedi un preventivo.",
      sub: "Indica intervento e zona: ti rispondiamo per organizzare il sopralluogo.",
      sentTitle: "Richiesta pronta.",
      sentCopy: "Si apre WhatsApp con i dati del lavoro. Se preferisci, chiama o scrivi direttamente.",
      name: "Nome e cognome",
      phone: "Telefono",
      email: "Email",
      intervention: "Tipo di intervento",
      zone: "Zona",
      place: "Comune o quartiere",
      placePlaceholder: "Es. Città Studi, Sesto San Giovanni…",
      notes: "Raccontaci il lavoro",
      submit: "Invia richiesta",
      interventions: [
        { id: "renovations", label: "Ristrutturazioni" },
        { id: "baths", label: "Bagni" },
        { id: "drywall", label: "Cartongesso" },
        { id: "finishes", label: "Finiture" },
      ],
      zones: [
        { id: "milan", label: "Milano città" },
        { id: "milan-province", label: "Provincia di Milano" },
        { id: "monza", label: "Monza e Brianza" },
        { id: "bergamo", label: "Bergamo" },
        { id: "como", label: "Como" },
        { id: "varese", label: "Varese" },
        { id: "pavia", label: "Pavia" },
        { id: "other", label: "Altra zona" },
      ],
      otherZone: "other",
      message: {
        hello: "Buongiorno, sono",
        client: "un cliente",
        visit: "Vorrei un sopralluogo e un preventivo per:",
        zone: "Zona:",
        phone: "Telefono:",
        email: "Email:",
        work: "Lavoro:",
      },
    },
    footer: {
      tagline: `In Italia dal ${BUSINESS.sinceItaly} · Impresa da ${BUSINESS.yearsInBusiness} anni`,
      navigate: "Naviga",
      contacts: "Contatti",
      notes: "Note",
      backToTop: "Torna su",
      area: "Milano e provincia",
    },
    cookies: {
      title: "Utilizziamo i cookie",
      body: "Usiamo cookie tecnici necessari, sempre attivi per il funzionamento del sito. Con il tuo consenso possiamo usare anche cookie di statistica anonima e di preferenza. Puoi accettare tutti, continuare solo con i necessari oppure personalizzare la scelta.",
      acceptAll: "Accetta tutti",
      necessaryOnly: "Solo necessari",
      customize: "Personalizza",
      closePrefs: "Chiudi preferenze cookie",
      prefsTitle: "Preferenze cookie",
      prefsLead: "Scegli quali cookie facoltativi attivare. I cookie tecnici necessari restano sempre attivi.",
      necessaryTitle: "Cookie tecnici necessari",
      necessaryCopy: "Sempre attivi. Servono al funzionamento delle pagine.",
      statsTitle: "Statistiche anonime",
      statsCopy: "Misurano in forma aggregata l’uso del sito, senza profilazione.",
      prefsCookieTitle: "Preferenze",
      prefsCookieCopy: "Ricordano le scelte di visualizzazione espresse durante la visita.",
      save: "Salva preferenze",
    },
    lightbox: {
      close: "Chiudi",
      previous: "Foto precedente",
      next: "Foto successiva",
    },
    brandHome: "HMZ Edilizia e Finiture, torna all'inizio",
    legal: {
      kicker: "Note legali",
      back: "Torna al sito",
      privacyTitle: "Privacy",
      privacy: [
        `Titolare del trattamento: ${BUSINESS.legalName}. Area di lavoro: ${BUSINESS.area}.`,
        `I recapiti usati per rispondere alle richieste sono il telefono ${BUSINESS.phoneDisplay} e l'email ${BUSINESS.email}. I dati inviati tramite WhatsApp, telefono o email servono solo a ricontattare il cliente e a preparare un sopralluogo o un preventivo.`,
        "Questo sito non usa moduli con salvataggio su server proprio. La richiesta di preventivo apre WhatsApp o il client email del visitatore.",
        `Per esercitare i diritti sui dati personali scrivere a ${BUSINESS.email}.`,
      ],
      cookieTitle: "Cookie",
      cookies: [
        `Il sito di ${BUSINESS.legalName} non installa cookie di profilazione né strumenti di analytics di terze parti.`,
        "Possono essere usati solo cookie tecnici necessari al funzionamento delle pagine. I collegamenti a WhatsApp, telefono ed email aprono servizi esterni, soggetti alle rispettive informative.",
      ],
    },
  },
  en: {
    nav: {
      about: "About",
      services: "Services",
      work: "Work",
      process: "Process",
      quote: "Request a quote",
      openMenu: "Open navigation",
      closeMenu: "Close navigation",
      main: "Primary",
      mobile: "Mobile",
      menu: "Menu",
      language: "Language",
    },
    hero: {
      label: "HMZ introduction",
      eyebrow: "Renovations / Interiors / Finishes",
      line1: "Homes. Baths.",
      line2: "Interiors.",
      line3: "Built right",
      cta: "Explore our work",
      site: "Site",
      phases: "Site phases",
      goToPhase: "Go to phase",
      slides: [
        {
          alt: "HMZ site: open ceiling with insulation and metal framing",
          caption: "Structure and insulation",
        },
        {
          alt: "Drywall being installed, with site lighting",
          caption: "Drywall and walls",
        },
        {
          alt: "Renovated bathroom with light finishes and a shower enclosure",
          caption: "Finishes and interiors",
        },
      ],
    },
    about: {
      kicker: "About us",
      story: `HMZ s.r.l.s, led by ${BUSINESS.owner}, has worked in construction in Italy since ${BUSINESS.sinceItaly} and has been a company for ${BUSINESS.yearsInBusiness} years in Milan and province, following every renovation from the site to the finishes with artisan care.`,
      breaksAfter: ["construction", "province,"],
      keepTogether: [["the", "finishes"]],
    },
    services: {
      kicker: "Services",
      line1: "Where we",
      line2: "step in",
      previous: "Previous service",
      next: "Next service",
      items: [
        {
          id: "interni",
          number: "01",
          title: "Interior renovations",
          summary: "Spaces redesigned in Milan and the province, from site work to the finish.",
        },
        {
          id: "bagni",
          number: "02",
          title: "Bathrooms and apartments",
          summary: "Bathroom and apartment refurbishment, defined during the site visit.",
        },
        {
          id: "cartongesso",
          number: "03",
          title: "Drywall",
          summary: "Walls, false ceilings and coves for clearer, more ordered rooms.",
        },
        {
          id: "finiture",
          number: "04",
          title: "Finishes and repairs",
          summary: "Skimming, painting, and work on damp, leaks and cracks.",
        },
      ],
    },
    works: {
      kicker: "Work",
      line1: "The work.",
      line2: "Step by step",
      lead: "Every site is followed with order: structure, drywall and finish. The photographs show real HMZ work.",
      items: [
        {
          alt: "Drywall with window light and geometric shadows",
          title: "Walls and light",
          subtitle: "Phase 01 · Drywall",
        },
        {
          alt: "HMZ site: open ceiling with insulation and metal framing",
          title: "Ceiling and insulation",
          subtitle: "Phase 02 · Site",
        },
        {
          alt: "Drywall being installed, with site lighting",
          title: "Drywall",
          subtitle: "Phase 03 · Walls",
        },
        {
          alt: "Renovated bathroom with light finishes and a shower enclosure",
          title: "Bathroom",
          subtitle: "Phase 04 · Bathrooms and apartments",
        },
        {
          alt: "Detail of a light wall with side light",
          title: "Finish detail",
          subtitle: "Phase 05 · Surfaces",
        },
        {
          alt: "Ceiling installation with metal framing and insulation",
          title: "Ceiling installation",
          subtitle: "Phase 06 · Structure",
        },
        {
          alt: "Interiors under renovation, corridor with drywall",
          title: "Interiors",
          subtitle: "Phase 07 · Renovation",
        },
        {
          alt: "Wall being skimmed, from raw surface to finish",
          title: "Finishes",
          subtitle: "Phase 08 · Skimming",
        },
        {
          alt: "External insulation being installed on an outer wall, with skim coat",
          title: "Insulation",
          subtitle: "Phase 09 · External insulation",
        },
      ],
    },
    method: {
      kicker: "Our process",
      line1: "A clear",
      line2: "process",
      steps: [
        {
          number: "01",
          title: "Listening",
          body: "On a site visit in Milan and the province we understand needs, spaces and goals.",
        },
        {
          number: "02",
          title: "Planning",
          body: "We define the work, materials and timing, with a clear quote after the visit.",
        },
        {
          number: "03",
          title: "Delivery",
          body: "We follow the work through to handover, with one contact: Abdelaziz Mohamed.",
        },
      ],
    },
    cta: {
      line1: "Have a project",
      line2: "in mind",
      copy: ["Tell us about your project.", "We will get back to you with a proposal", "that is clear and without obligation."],
    },
    quote: {
      close: "Close",
      brand: "Quote",
      title: "Request a quote.",
      sub: "Share the work and the area: we will reply to arrange the site visit.",
      sentTitle: "Request ready.",
      sentCopy: "WhatsApp opens with the job details. If you prefer, call or write directly.",
      name: "Full name",
      phone: "Phone",
      email: "Email",
      intervention: "Type of work",
      zone: "Area",
      place: "Town or neighbourhood",
      placePlaceholder: "E.g. Città Studi, Sesto San Giovanni…",
      notes: "Tell us about the work",
      submit: "Send request",
      interventions: [
        { id: "renovations", label: "Renovations" },
        { id: "baths", label: "Bathrooms" },
        { id: "drywall", label: "Drywall" },
        { id: "finishes", label: "Finishes" },
      ],
      zones: [
        { id: "milan", label: "Milan city" },
        { id: "milan-province", label: "Province of Milan" },
        { id: "monza", label: "Monza and Brianza" },
        { id: "bergamo", label: "Bergamo" },
        { id: "como", label: "Como" },
        { id: "varese", label: "Varese" },
        { id: "pavia", label: "Pavia" },
        { id: "other", label: "Other area" },
      ],
      otherZone: "other",
      message: {
        hello: "Hello, I am",
        client: "a client",
        visit: "I would like a site visit and a quote for:",
        zone: "Area:",
        phone: "Phone:",
        email: "Email:",
        work: "Work:",
      },
    },
    footer: {
      tagline: `In Italy since ${BUSINESS.sinceItaly} · Established ${BUSINESS.yearsInBusiness} years`,
      navigate: "Navigate",
      contacts: "Contacts",
      notes: "Notes",
      backToTop: "Back to top",
      area: "Milan and province",
    },
    cookies: {
      title: "We use cookies",
      body: "We use necessary technical cookies, always active so the site can work. With your consent we may also use anonymous statistics cookies and preference cookies. You can accept all, continue with necessary cookies only, or customise your choice.",
      acceptAll: "Accept all",
      necessaryOnly: "Necessary only",
      customize: "Customise",
      closePrefs: "Close cookie preferences",
      prefsTitle: "Cookie preferences",
      prefsLead: "Choose which optional cookies to enable. Necessary technical cookies stay active.",
      necessaryTitle: "Necessary technical cookies",
      necessaryCopy: "Always active. They are needed for the pages to work.",
      statsTitle: "Anonymous statistics",
      statsCopy: "They measure site use in aggregate, without profiling.",
      prefsCookieTitle: "Preferences",
      prefsCookieCopy: "They remember display choices made during the visit.",
      save: "Save preferences",
    },
    lightbox: {
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
    },
    brandHome: "HMZ Construction and Finishes, back to the start",
    legal: {
      kicker: "Legal notes",
      back: "Back to the site",
      privacyTitle: "Privacy",
      privacy: [
        `Data controller: ${BUSINESS.legalName}. Work area: Milan and province.`,
        `The contacts used to reply to requests are the phone ${BUSINESS.phoneDisplay} and the email ${BUSINESS.email}. Data sent by WhatsApp, phone or email is used only to contact the client and prepare a site visit or a quote.`,
        "This site does not store form data on its own server. A quote request opens WhatsApp or the visitor’s email client.",
        `To exercise rights over personal data, write to ${BUSINESS.email}.`,
      ],
      cookieTitle: "Cookie",
      cookies: [
        `The site of ${BUSINESS.legalName} does not install profiling cookies or third-party analytics tools.`,
        "Only technical cookies needed for the pages to work may be used. Links to WhatsApp, phone and email open external services, subject to their own notices.",
      ],
    },
  },
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: Copy;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "en" || saved === "it") return saved;
  } catch {
    return "it";
  }
  return "it";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("it");

  useEffect(() => {
    setLocaleState(readStoredLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      /* ignore quota / private mode */
    }
  };

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      copy: COPY[locale],
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return value;
}
