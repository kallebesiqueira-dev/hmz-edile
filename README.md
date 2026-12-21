# HMZ s.r.l.s — Abdelaziz Mohamed

Bilingual site for **HMZ s.r.l.s — Abdelaziz Mohamed**. Residential works in Milan and province: bathroom and apartment renovations, drywall, external thermal insulation, skim coating / decorative plaster / painting, and repairs for dampness, leaks and cracks. In Italy since 2015 · 3 years in business.

Sito bilingue di **HMZ s.r.l.s — Abdelaziz Mohamed**. Lavori residenziali a Milano e provincia: ristrutturazioni di bagni e appartamenti, cartongesso, cappotto termico, rasatura / gesso finto / pittura, e riparazioni per umidità, infiltrazioni e crepe. In Italia dal 2015, impresa da 3 anni.

Repository: [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile)

The design plan, tokens, grid, motion and components are documented in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). CSS tokens live in `app/tokens.css` and are imported by `app/globals.css`.

Il piano di design, i token, la griglia, il movimento e i componenti sono in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). I token CSS sono in `app/tokens.css`, importati da `app/globals.css`.

---

## English

### Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Looping Hero video of real interior renovation work

### Visual system

The page sits in a rounded framed shell on a deep surround `#030913`. Inside the shell the field is `#071426`, with panels `#0B1E38` and `#10294C`, white headlines, body `#DCE8F8`, labels `#8FAAD0`, and cobalt signals `#3B82F6` / `#60A5FA`.

Typography:

- Display: **Jost** 200–500
- Body / UI: **Plus Jakarta Sans** 400–600
- Technical figures: **IBM Plex Mono** 400–500

### Architecture

The site is a single App Router page. `LanguageProvider` reads `?lang=it|en`, defaults to Italian, and persists the choice in `localStorage`. Copy lives in `lib/i18n.ts`. Real contact details live in `lib/contact.ts`. Switching language updates the copy in place and refreshes ScrollTrigger; the pinned Method timeline is not torn down.

1. Full-bleed looping Hero video of real interior renovation work. The only Hero text is the centered bottom signature **HMZ s.r.l.s — Abdelaziz Mohamed**. There are no Hero CTAs.
2. Intro with the verified facts: in Italy since 2015, 3 years in business, Milan & Province, five services.
3. Services: five cards, one for each real service, opening into a split lightbox.
4. Method: a scroll-pinned timeline of site visit, clear quote, careful execution, and clean handover.
5. Quote request: select the real services, then contact by WhatsApp, phone or email. No invented prices.
6. Closing band, then a three-column footer with brand, navigation and real contacts. The copyright `© 2026 HMZ s.r.l.s — Abdelaziz Mohamed` sits at the very bottom.
7. A compact assistant on the bottom-right answers the verified facts in Italian and English, then hands off to WhatsApp.

### Contact

- Phone / WhatsApp: `+39 366 166 3347` (`tel:+393661663347`, `https://wa.me/393661663347`)
- Email: `edilehmz@gmail.com`
- Area: Milan & Province

### Hero video and service photography

The live Hero uses `public/video/hero-work.mp4`, an 8-second looping shot of real interior renovation work, with `public/images/hero-poster.jpg` as the poster. The video autoplays muted, loops, and plays inline. A short opacity dip near the loop seam keeps the restart from jumping. `prefers-reduced-motion` pauses the video and leaves the poster visible.

Service photographs:

- `public/images/service-bagni-appartamenti.jpg`
- `public/images/service-cartongesso.jpg`
- `public/images/service-cappotto-termico.jpg`
- `public/images/service-rasatura-pittura.jpg`
- `public/images/service-riparazioni.jpg`

### Motion

`components/hero-video.tsx` fills the framed Hero with the looping renovation video. The page sits in a rounded shell (`max-w-[1440px]`) with outer padding. A small assistant widget answers common questions from the verified facts and opens WhatsApp. There is no canvas preloader, no frame lerp loop, and no Hero pin spacer. `/video` and `/images` are served with long-lived immutable cache headers.

Display titles use a `1.16` line-height and padded reveal masks so descenders and Italian accents stay fully visible. Other sections use masked title lifts, horizontal rule sweeps, transform/opacity reveals, gallery parallax, a pinned method timeline, a split lightbox, and a staggered drawer entrance. `prefers-reduced-motion` pauses the Hero video and skips the remaining choreography.

### Quote request

`lib/quote.ts` stores the selected real services. The plate lists those services and offers **Request a site visit and quote**. WhatsApp opens `https://wa.me/393661663347` with a prefilled summary. Phone and email links use the real contacts. No online price is shown.

### Local development

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
npm start
```

### Vercel

This is a standard Next.js app. Import [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile) in Vercel, keep the default build command `npm run build`, and deploy. No environment variables are required. Do not deploy until the preview has been reviewed.

---

## Italiano

### Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Video Hero in loop di un vero lavoro di ristrutturazione interna

### Sistema visivo

La pagina sta in un guscio arrotondato su un fondo `#030913`. Dentro il guscio il campo è `#071426`, con pannelli `#0B1E38` e `#10294C`, titoli bianchi, testo `#DCE8F8`, etichette `#8FAAD0` e segnali cobalto `#3B82F6` / `#60A5FA`.

Tipografia:

- Display: **Jost** 200–500
- Testo / UI: **Plus Jakarta Sans** 400–600
- Figure tecniche: **IBM Plex Mono** 400–500

### Architettura

Il sito è una sola pagina App Router. `LanguageProvider` legge `?lang=it|en`, imposta l’italiano come lingua predefinita e salva la scelta in `localStorage`. I testi sono in `lib/i18n.ts`. I recapiti reali sono in `lib/contact.ts`. Il cambio lingua aggiorna i testi sul posto e ricalcola ScrollTrigger; il pin del Metodo non viene smontato.

1. Hero a tutto campo con video in loop di un vero lavoro di ristrutturazione interna. L’unico testo dell’Hero è la firma centrata in basso **HMZ s.r.l.s — Abdelaziz Mohamed**. Non ci sono CTA nell’Hero.
2. Introduzione con i fatti verificati: in Italia dal 2015, impresa da 3 anni, Milano e provincia, cinque servizi.
3. Servizi: cinque schede, una per ogni servizio reale, con lightbox a due colonne.
4. Metodo: timeline pinnata di sopralluogo, preventivo chiaro, esecuzione curata e consegna pulita.
5. Richiesta di preventivo: si scelgono i servizi reali, poi si contatta via WhatsApp, telefono o email. Nessun prezzo inventato.
6. Fascia di chiusura, poi footer a tre colonne con marchio, navigazione e recapiti reali. Il copyright `© 2026 HMZ s.r.l.s — Abdelaziz Mohamed` sta in fondo.
7. Un assistente compatto in basso a destra risponde con i fatti verificati in italiano e inglese, poi passa a WhatsApp.

### Contatti

- Telefono / WhatsApp: `+39 366 166 3347` (`tel:+393661663347`, `https://wa.me/393661663347`)
- Email: `edilehmz@gmail.com`
- Area: Milano e provincia

### Video Hero e fotografie dei servizi

L’Hero usa `public/video/hero-work.mp4`, una ripresa di 8 secondi in loop di un vero lavoro di ristrutturazione interna, con `public/images/hero-poster.jpg` come poster. Il video parte in automatico, senza audio, in loop e inline. Un breve calo di opacità vicino al punto di loop evita lo stacco. Con `prefers-reduced-motion` il video si ferma e resta visibile il poster.

Fotografie dei servizi:

- `public/images/service-bagni-appartamenti.jpg`
- `public/images/service-cartongesso.jpg`
- `public/images/service-cappotto-termico.jpg`
- `public/images/service-rasatura-pittura.jpg`
- `public/images/service-riparazioni.jpg`

### Movimento

`components/hero-video.tsx` riempie l’Hero incorniciato con il video di ristrutturazione in loop. La pagina sta in un guscio arrotondato (`max-w-[1440px]`) con padding esterno. Un piccolo assistente risponde alle domande comuni con i fatti verificati e apre WhatsApp. Non ci sono preloader canvas, loop di fotogrammi né pin spacer dell’Hero. `/video` e `/images` usano cache immutable a lunga durata.

I titoli display usano interlinea `1.16` e maschere con padding, così discendenti e accenti italiani restano interamente visibili. Le altre sezioni usano titoli mascherati, regole orizzontali che si disegnano, rivelazioni in transform/opacity, parallasse in galleria, timeline pinnata del metodo, lightbox a due colonne e ingresso staggered del drawer. Con `prefers-reduced-motion` il video Hero si ferma e la coreografia restante viene saltata.

### Preventivo

`lib/quote.ts` conserva i servizi reali selezionati. La piastra elenca quei servizi e offre **Richiedi sopralluogo e preventivo**. WhatsApp apre `https://wa.me/393661663347` con un riepilogo precompilato. Telefono ed email usano i recapiti reali. Nessun prezzo è mostrato online.

### Sviluppo locale

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
npm start
```

### Vercel

È un’app Next.js standard. Importare [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile) su Vercel, lasciare il comando di build `npm run build` e pubblicare. Non servono variabili d’ambiente. Non pubblicare prima della revisione dell’anteprima.
