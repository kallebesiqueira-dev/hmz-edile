# HMZ Edile — Abdelaziz Mohamed

Bilingual site for **HMZ Edile — Abdelaziz Mohamed**. Residential works in Milan and province: bathroom and apartment renovations, drywall, external thermal insulation, skim coating / decorative plaster / painting, and repairs for dampness, leaks and cracks. In Italy since 2015 · 3 years in business.

Sito bilingue di **HMZ Edile — Abdelaziz Mohamed**. Lavori residenziali a Milano e provincia: ristrutturazioni di bagni e appartamenti, cartongesso, cappotto termico, rasatura / gesso finto / pittura, e riparazioni per umidità, infiltrazioni e crepe. In Italia dal 2015, impresa da 3 anni.

Repository: [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile)

The design plan, tokens, grid, motion and components are documented in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). CSS tokens live in `app/tokens.css` and are imported by `app/globals.css`.

Il piano di design, i token, la griglia, il movimento e i componenti sono in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). I token CSS sono in `app/tokens.css`, importati da `app/globals.css`.

---

## English

### Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Photorealistic 121-frame WebP construction sequence (`1280×720`)

### Visual system

The page sits on architectural navy `#061121`, with secondary fields `#071426`, panels `#0B1E38` and `#10294C`, white headlines, body `#DCE8F8`, labels `#8FAAD0`, and cobalt signals `#3B82F6` / `#60A5FA`.

Typography:

- Display: **Jost** 200–500
- Body / UI: **Plus Jakarta Sans** 400–600
- Technical figures: **IBM Plex Mono** 400–500

### Architecture

The site is a single App Router page. `LanguageProvider` reads `?lang=it|en`, defaults to Italian, and persists the choice in `localStorage`. Copy lives in `lib/i18n.ts`. Real contact details live in `lib/contact.ts`. Switching language updates the copy in place and refreshes ScrollTrigger; pinned Hero and Method timelines are not torn down.

1. Full-viewport pinned construction hero. The canvas sequence is a visual of site work, not a claimed completed project. The stage names **HMZ Edile — Abdelaziz Mohamed**, Milan & Province, and the real experience line.
2. Intro with the verified facts: in Italy since 2015, 3 years in business, Milan & Province, five services.
3. Services: five cards, one for each real service, opening into a split lightbox.
4. Method: a scroll-pinned timeline of site visit, clear quote, careful execution, and clean handover.
5. Quote request: select the real services, then contact by WhatsApp, phone or email. No invented prices.
6. Closing band, then a three-column footer with brand, navigation and real contacts. The copyright `© 2026 HMZ Edile — Abdelaziz Mohamed` sits at the very bottom.

### Contact

- Phone / WhatsApp: `+39 366 166 3347` (`tel:+393661663347`, `https://wa.me/393661663347`)
- Email: `edilehmz@gmail.com`
- Area: Milan & Province

### Frame pipeline

The live Hero uses 121 photorealistic WebP frames of a European palace under construction, `frame-001.webp` through `frame-121.webp`, stored in `public/frames/construction/`. Each plate is `1280×720` and keeps the full building, foreground stone plaza and working tower crane inside the frame.

`scripts/construction-scene.html` and `scripts/generate-construction-frames.mjs` remain in the repo as the earlier procedural renderer. The shipped sequence is the photorealistic set.

Service photographs and frames:

- `public/images/palazzo-nord.jpg`
- `public/images/polo-direzionale.jpg`
- `public/images/residenza-alpina.jpg`
- `public/frames/construction/frame-078.webp`
- `public/frames/construction/frame-036.webp`

### Motion

`components/construction-sequence.tsx` pins a full-viewport canvas stage. Frame `001` is fetched and decoded first for instant first paint, then the remaining 120 frames load in parallel batches of 10 through `fetch` + `createImageBitmap`, falling back to `HTMLImageElement` + `img.decode()`. All decoded frames stay in a ref array for the life of the Hero.

A dedicated `requestAnimationFrame` loop lerps `currentFrame += (targetFrame - currentFrame) * 0.22`. The loop pauses when the Hero leaves the viewport or the tab is hidden. GSAP ScrollTrigger (`scrub: true`, `anticipatePin: 1`, pin distance `+=2800` on desktop) only writes `targetFrameRef`. A `ResizeObserver` plus window and visual-viewport listeners keep the canvas backing store matched to the Hero CSS size after reload or live resize, at a `devicePixelRatio` capped at 2. Drawing is full-bleed `cover`: landscape frames sit edge-to-edge with a bottom-weighted vertical anchor so the palace, crane and stone plaza stay visible; portrait frames cover the Hero and bias toward the palace. On mobile the phase and scroll HUD stays pinned to the bottom of the viewport. Phase copy and HUD values update in the DOM; React state does not change on every scroll tick. Remaining frames decode in small batches that yield to the main thread. `/frames` and `/images` are served with long-lived immutable cache headers.

Display titles use a `1.16` line-height and padded reveal masks so descenders and Italian accents stay fully visible. Other sections use masked title lifts, horizontal rule sweeps, transform/opacity reveals, gallery parallax, a pinned method timeline, a split lightbox, and a staggered drawer entrance. `prefers-reduced-motion` shows the completed palace and skips the choreography.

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
- Sequenza fotorealistica di 121 fotogrammi WebP (`1280×720`)

### Sistema visivo

La pagina poggia sul blu notte `#061121`, con campi secondari `#071426`, pannelli `#0B1E38` e `#10294C`, titoli bianchi, testo `#DCE8F8`, etichette `#8FAAD0` e segnali cobalto `#3B82F6` / `#60A5FA`.

Tipografia:

- Display: **Jost** 200–500
- Testo / UI: **Plus Jakarta Sans** 400–600
- Figure tecniche: **IBM Plex Mono** 400–500

### Architettura

Il sito è una sola pagina App Router. `LanguageProvider` legge `?lang=it|en`, imposta l’italiano come lingua predefinita e salva la scelta in `localStorage`. I testi sono in `lib/i18n.ts`. I recapiti reali sono in `lib/contact.ts`. Il cambio lingua aggiorna i testi sul posto e ricalcola ScrollTrigger; i pin di Hero e Metodo non vengono smontati.

1. Hero pinnato a tutto schermo. La sequenza canvas è una visuale di cantiere, non un’opera dichiarata come realizzata. Lo stage riporta **HMZ Edile — Abdelaziz Mohamed**, Milano e provincia e l’esperienza reale.
2. Introduzione con i fatti verificati: in Italia dal 2015, impresa da 3 anni, Milano e provincia, cinque servizi.
3. Servizi: cinque schede, una per ogni servizio reale, con lightbox a due colonne.
4. Metodo: timeline pinnata di sopralluogo, preventivo chiaro, esecuzione curata e consegna pulita.
5. Richiesta di preventivo: si scelgono i servizi reali, poi si contatta via WhatsApp, telefono o email. Nessun prezzo inventato.
6. Fascia di chiusura, poi footer a tre colonne con marchio, navigazione e recapiti reali. Il copyright `© 2026 HMZ Edile — Abdelaziz Mohamed` sta in fondo.

### Contatti

- Telefono / WhatsApp: `+39 366 166 3347` (`tel:+393661663347`, `https://wa.me/393661663347`)
- Email: `edilehmz@gmail.com`
- Area: Milano e provincia

### Pipeline dei fotogrammi

L’Hero usa 121 fotogrammi WebP fotorealistici di un palazzo europeo in costruzione, da `frame-001.webp` a `frame-121.webp`, in `public/frames/construction/`. Ogni lastra è `1280×720` e tiene nell’inquadratura l’intero edificio, la piazza in pietra e la gru a torre al lavoro.

`scripts/construction-scene.html` e `scripts/generate-construction-frames.mjs` restano nel repository come precedente renderer procedurale. La sequenza pubblicata è quella fotorealistica.

Fotografie e fotogrammi dei servizi:

- `public/images/palazzo-nord.jpg`
- `public/images/polo-direzionale.jpg`
- `public/images/residenza-alpina.jpg`
- `public/frames/construction/frame-078.webp`
- `public/frames/construction/frame-036.webp`

### Movimento

`components/construction-sequence.tsx` pinna uno stage canvas a tutto schermo. Il fotogramma `001` viene scaricato e decodificato per primo, poi i restanti 120 fotogrammi si caricano in batch paralleli da 10 con `fetch` + `createImageBitmap`, con fallback `HTMLImageElement` + `img.decode()`. Tutti i fotogrammi restano in un array ref per tutta la vita dell’Hero.

Un loop `requestAnimationFrame` interpola `currentFrame += (targetFrame - currentFrame) * 0.22`. Il loop si ferma quando l’Hero esce dalla viewport o la scheda è nascosta. GSAP ScrollTrigger (`scrub: true`, `anticipatePin: 1`, distanza di pin `+=2800` su desktop) aggiorna solo `targetFrameRef`. Un `ResizeObserver` e i listener di resize tengono il backing store del canvas allineato alla misura CSS dell’Hero dopo reload o ridimensionamento, con `devicePixelRatio` limitato a 2. Il disegno è `cover` a tutto schermo: in landscape l’immagine riempie l’Hero con ancoraggio verso il basso, così palazzo, gru e piazza restano visibili; in portrait copre l’Hero e punta sul palazzo. Su mobile fase e testo di scorrimento restano ancorati in fondo. I fotogrammi restanti si decodificano in piccoli batch che cedono il main thread. `/frames` e `/images` usano cache immutable a lunga durata.

I titoli display usano interlinea `1.16` e maschere con padding, così discendenti e accenti italiani restano interamente visibili. Le altre sezioni usano titoli mascherati, regole orizzontali che si disegnano, rivelazioni in transform/opacity, parallasse in galleria, timeline pinnata del metodo, lightbox a due colonne e ingresso staggered del drawer. Con `prefers-reduced-motion` viene mostrato il palazzo completato e la coreografia viene saltata.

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
