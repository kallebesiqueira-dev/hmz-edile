# HMZ S.R.L. — Impresa Edile & Ingegneria Civile

Luxury European construction flagship for **HMZ S.R.L.** Deep architectural navy, white ink, a photorealistic 121-frame palace construction sequence, bespoke blue-hour photography, and a bilingual IT/EN quote configurator.

Flagship di cantiere europeo per **HMZ S.R.L.** Blu notte architettonico, inchiostro bianco, sequenza fotorealistica del palazzo in 121 fotogrammi, fotografia blue-hour e configuratore di preventivo bilingue IT/EN.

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

The site is a single App Router page. `LanguageProvider` reads `?lang=it|en`, defaults to Italian, and persists the choice in `localStorage`. Copy lives in `lib/i18n.ts`.

1. Full-viewport pinned construction hero. A real European palace rises from foundations to handover while a tower crane works over the site. Typography, phase title, elevation `0.0 m → 24.5 m` and progress sit on a clean stage.
2. Manifesto and engineering metrics: 38+ years, 140+ works, Class A4, ISO 9001 · SOA.
3. Opere selezionate: three blue-hour photographs in an asymmetric gallery, opening into a split GSAP lightbox.
4. Metodo costruttivo: a scroll-pinned timeline of Ingegneria & BIM, Strutture & Involucro A4, and Chiavi in Mano.
5. Preventivo indicativo configurator and official-request drawer.
6. Closing band with a quote CTA, then a three-column footer for brand, navigation and Milan office contacts. The legal bar `© 2026 HMZ S.R.L.` sits at the very bottom, with Back to top on the right.

### Frame pipeline

The live Hero uses 121 photorealistic WebP frames of a European palace under construction, `frame-001.webp` through `frame-121.webp`, stored in `public/frames/construction/`. Each plate is `1280×720` and keeps the full building, foreground stone plaza and working tower crane inside the frame.

`scripts/construction-scene.html` and `scripts/generate-construction-frames.mjs` remain in the repo as the earlier procedural renderer. The shipped sequence is the photorealistic set.

Gallery photographs:

- `public/images/residenza-alpina.jpg` — Residenza Alpina Bianca
- `public/images/polo-direzionale.jpg` — Polo Direzionale Azzurro
- `public/images/palazzo-nord.jpg` — Riqualificazione Palazzo Nord

### Motion

`components/construction-sequence.tsx` pins a full-viewport canvas stage. Frame `001` is fetched and decoded first for instant first paint, then the remaining 120 frames load in parallel batches of 10 through `fetch` + `createImageBitmap`, falling back to `HTMLImageElement` + `img.decode()`. All decoded frames stay in a ref array for the life of the Hero.

A dedicated `requestAnimationFrame` loop lerps `currentFrame += (targetFrame - currentFrame) * 0.22`. The loop pauses when the Hero leaves the viewport or the tab is hidden. GSAP ScrollTrigger (`scrub: true`, `anticipatePin: 1`, pin distance `+=2800` on desktop) only writes `targetFrameRef`. A `ResizeObserver` plus window and visual-viewport listeners keep the canvas backing store matched to the Hero CSS size after reload or live resize, at a `devicePixelRatio` capped at 2. Drawing is full-bleed `cover`: landscape frames sit edge-to-edge with a bottom-weighted vertical anchor so the palace, crane and stone plaza stay visible; portrait frames cover the Hero and bias toward the palace. On mobile the phase and scroll HUD stays pinned to the bottom of the viewport. Phase copy and HUD values update in the DOM; React state does not change on every scroll tick. Remaining frames decode in small batches that yield to the main thread. `/frames` and `/images` are served with long-lived immutable cache headers.

Display titles use a `1.16` line-height and padded reveal masks so descenders and Italian accents stay fully visible. Other sections use masked title lifts, horizontal rule sweeps, transform/opacity reveals, gallery parallax, a pinned method timeline, a split lightbox, animated Preventivo figures, and a staggered drawer entrance. `prefers-reduced-motion` shows the completed palace and skips the choreography.

### Quote configurator

`lib/quote.ts` computes an indicative range from intervention type, area (`80–2.500 m²`), finish level and optional modules. The specification plate shows estimate, duration and energy class. **Richiedi Preventivo Ufficiale** opens a drawer prefilled with the current configuration. Submission stays in the browser and returns a local receipt — this demo does not send data to a server.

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

Il sito è una sola pagina App Router. `LanguageProvider` legge `?lang=it|en`, imposta l’italiano come lingua predefinita e salva la scelta in `localStorage`. I testi sono in `lib/i18n.ts`.

1. Hero pinnato a tutto schermo. Un palazzo europeo reale cresce dalle fondazioni alla consegna mentre una gru a torre lavora sul cantiere. Titolo di fase, quota `0.0 m → 24.5 m` e avanzamento restano su uno stage pulito.
2. Manifesto e misure: 38+ anni, 140+ opere, Classe A4, ISO 9001 · SOA.
3. Opere selezionate: tre fotografie blue-hour in una galleria asimmetrica, con lightbox GSAP a due colonne.
4. Metodo costruttivo: timeline pinnata di Ingegneria & BIM, Strutture & Involucro A4 e Chiavi in Mano.
5. Configuratore Preventivo indicativo e drawer di richiesta ufficiale.
6. Fascia di chiusura con CTA di preventivo, poi footer a tre colonne per marchio, navigazione e sede di Milano. La barra legale `© 2026 HMZ S.R.L.` sta in fondo, con Torna su a destra.

### Pipeline dei fotogrammi

L’Hero usa 121 fotogrammi WebP fotorealistici di un palazzo europeo in costruzione, da `frame-001.webp` a `frame-121.webp`, in `public/frames/construction/`. Ogni lastra è `1280×720` e tiene nell’inquadratura l’intero edificio, la piazza in pietra e la gru a torre al lavoro.

`scripts/construction-scene.html` e `scripts/generate-construction-frames.mjs` restano nel repository come precedente renderer procedurale. La sequenza pubblicata è quella fotorealistica.

Fotografie di galleria:

- `public/images/residenza-alpina.jpg` — Residenza Alpina Bianca
- `public/images/polo-direzionale.jpg` — Polo Direzionale Azzurro
- `public/images/palazzo-nord.jpg` — Riqualificazione Palazzo Nord

### Movimento

`components/construction-sequence.tsx` pinna uno stage canvas a tutto schermo. Il fotogramma `001` viene scaricato e decodificato per primo, poi i restanti 120 fotogrammi si caricano in batch paralleli da 10 con `fetch` + `createImageBitmap`, con fallback `HTMLImageElement` + `img.decode()`. Tutti i fotogrammi restano in un array ref per tutta la vita dell’Hero.

Un loop `requestAnimationFrame` interpola `currentFrame += (targetFrame - currentFrame) * 0.22`. Il loop si ferma quando l’Hero esce dalla viewport o la scheda è nascosta. GSAP ScrollTrigger (`scrub: true`, `anticipatePin: 1`, distanza di pin `+=2800` su desktop) aggiorna solo `targetFrameRef`. Un `ResizeObserver` e i listener di resize tengono il backing store del canvas allineato alla misura CSS dell’Hero dopo reload o ridimensionamento, con `devicePixelRatio` limitato a 2. Il disegno è `cover` a tutto schermo: in landscape l’immagine riempie l’Hero con ancoraggio verso il basso, così palazzo, gru e piazza restano visibili; in portrait copre l’Hero e punta sul palazzo. Su mobile fase e testo di scorrimento restano ancorati in fondo. I fotogrammi restanti si decodificano in piccoli batch che cedono il main thread. `/frames` e `/images` usano cache immutable a lunga durata.

I titoli display usano interlinea `1.16` e maschere con padding, così discendenti e accenti italiani restano interamente visibili. Le altre sezioni usano titoli mascherati, regole orizzontali che si disegnano, rivelazioni in transform/opacity, parallasse in galleria, timeline pinnata del metodo, lightbox a due colonne, cifre animate del Preventivo e ingresso staggered del drawer. Con `prefers-reduced-motion` viene mostrato il palazzo completato e la coreografia viene saltata.

### Preventivo

`lib/quote.ts` calcola una forchetta indicativa da tipo di intervento, superficie (`80–2.500 m²`), finitura e moduli. La piastra di specifica mostra stima, durata e classe energetica. **Richiedi Preventivo Ufficiale** apre un drawer già compilato con la configurazione. L’invio resta nel browser e restituisce una ricevuta locale: questa demo non invia dati a un server.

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
