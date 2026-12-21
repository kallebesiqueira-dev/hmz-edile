# HMZ S.R.L. — Impresa Edile & Ingegneria Civile

Luxury European construction flagship for **HMZ S.R.L.** Deep architectural navy, white ink, a realistic 144-frame palace sequence, bespoke blue-hour photography, and a bilingual IT/EN quote configurator.

Flagship di cantiere europeo per **HMZ S.R.L.** Blu notte architettonico, inchiostro bianco, sequenza realistica del palazzo in 144 fotogrammi, fotografia blue-hour e configuratore di preventivo bilingue IT/EN.

Repository: [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile)

The design plan, tokens, grid, motion and components are documented in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). CSS tokens live in `app/tokens.css` and are imported by `app/globals.css`.

Il piano di design, i token, la griglia, il movimento e i componenti sono in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). I token CSS sono in `app/tokens.css`, importati da `app/globals.css`.

---

## English

### Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Three.js palace rendered offline into a WebP frame sequence

### Visual system

The page sits on architectural navy `#061121`, with secondary fields `#071426`, panels `#0B1E38` and `#10294C`, white headlines, body `#DCE8F8`, labels `#8FAAD0`, and cobalt signals `#3B82F6` / `#60A5FA`.

Typography:

- Display: **Jost** 200–500
- Body / UI: **Plus Jakarta Sans** 400–600
- Technical figures: **IBM Plex Mono** 400–500

### Architecture

The site is a single App Router page. `LanguageProvider` reads `?lang=it|en`, defaults to Italian, and persists the choice in `localStorage`. Copy lives in `lib/i18n.ts`.

1. Full-viewport sticky construction hero. The palace rises from the survey grid to handover. Typography, phase title, elevation `0.0 m → 24.5 m` and progress sit on a clean stage.
2. Manifesto and engineering metrics: 38+ years, 140+ works, Class A4, ISO 9001 · SOA.
3. Opere selezionate: three blue-hour photographs in an asymmetric gallery, opening into a split GSAP lightbox.
4. Metodo costruttivo: a scroll-pinned timeline of Ingegneria & BIM, Strutture & Involucro A4, and Chiavi in Mano.
5. Preventivo indicativo configurator and official-request drawer.
6. Closing statement and footer `© 2026 HMZ S.R.L. · by CTRL®`.

### Frame pipeline

`scripts/construction-scene.html` builds a 6-storey Palazzo Contemporaneo: recessed ground colonnade, fair-faced white concrete slabs and fins, sapphire curtain wall with dark mullions, visible interiors and warm linear ceiling light, glass balconies, rooftop pavilion, travertine plaza reflections, and a lattice tower crane that rotates and withdraws before handover. The backdrop stays `#061121`.

`scripts/generate-construction-frames.mjs` opens that scene in headless Chrome, renders frames `001–144` at `1280×720`, and writes WebP files to `public/frames/construction/`.

```bash
npm run generate:frames
```

Gallery photographs:

- `public/images/residenza-alpina.jpg` — Residenza Alpina Bianca
- `public/images/polo-direzionale.jpg` — Polo Direzionale Azzurro
- `public/images/palazzo-nord.jpg` — Riqualificazione Palazzo Nord

### Motion

`components/construction-sequence.tsx` keeps a CSS-sticky canvas stage. Frames are preloaded, decoded to `ImageBitmap` when available, and drawn with a `requestAnimationFrame` inertia loop plus sub-frame alpha crossfade. GSAP ScrollTrigger scrubs masked phase headlines, the elevation counter and the progress needle.

Other sections use masked title lifts, horizontal rule sweeps, clip-path photographic reveals, gallery parallax, a pinned method timeline, a split lightbox, animated Preventivo figures, and a staggered drawer entrance. `prefers-reduced-motion` shows the completed palace and skips the choreography.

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
- Palazzo Three.js renderizzato offline in una sequenza di fotogrammi WebP

### Sistema visivo

La pagina poggia sul blu notte `#061121`, con campi secondari `#071426`, pannelli `#0B1E38` e `#10294C`, titoli bianchi, testo `#DCE8F8`, etichette `#8FAAD0` e segnali cobalto `#3B82F6` / `#60A5FA`.

Tipografia:

- Display: **Jost** 200–500
- Testo / UI: **Plus Jakarta Sans** 400–600
- Figure tecniche: **IBM Plex Mono** 400–500

### Architettura

Il sito è una sola pagina App Router. `LanguageProvider` legge `?lang=it|en`, imposta l’italiano come lingua predefinita e salva la scelta in `localStorage`. I testi sono in `lib/i18n.ts`.

1. Hero sticky a tutto schermo. Il palazzo cresce dalla griglia di cantiere alla consegna. Titolo di fase, quota `0.0 m → 24.5 m` e avanzamento restano su uno stage pulito.
2. Manifesto e misure: 38+ anni, 140+ opere, Classe A4, ISO 9001 · SOA.
3. Opere selezionate: tre fotografie blue-hour in una galleria asimmetrica, con lightbox GSAP a due colonne.
4. Metodo costruttivo: timeline pinnata di Ingegneria & BIM, Strutture & Involucro A4 e Chiavi in Mano.
5. Configuratore Preventivo indicativo e drawer di richiesta ufficiale.
6. Chiusura e footer `© 2026 HMZ S.R.L. · by CTRL®`.

### Pipeline dei fotogrammi

`scripts/construction-scene.html` costruisce un Palazzo Contemporaneo di sei piani: colonnato arretrato al piano terra, solai e lame in calcestruzzo bianco faccia a vista, facciata continua zaffiro con montanti scuri, interni visibili e luce lineare calda, balconi in vetro, padiglione di copertura, riflessi della piazza in travertino e gru a traliccio che ruota e si ritira prima della consegna. Lo sfondo resta `#061121`.

`scripts/generate-construction-frames.mjs` apre la scena in Chrome headless, renderizza i fotogrammi `001–144` a `1280×720` e scrive i WebP in `public/frames/construction/`.

```bash
npm run generate:frames
```

Fotografie di galleria:

- `public/images/residenza-alpina.jpg` — Residenza Alpina Bianca
- `public/images/polo-direzionale.jpg` — Polo Direzionale Azzurro
- `public/images/palazzo-nord.jpg` — Riqualificazione Palazzo Nord

### Movimento

`components/construction-sequence.tsx` mantiene uno stage canvas sticky. I fotogrammi vengono precaricati, decodificati in `ImageBitmap` quando possibile e disegnati con un loop `requestAnimationFrame` a inerzia e crossfade alpha. GSAP ScrollTrigger sincronizza i titoli di fase mascherati, il contatore di quota e l’ago di avanzamento.

Le altre sezioni usano titoli mascherati, regole orizzontali che si disegnano, rivelazioni fotografiche `clip-path`, parallasse in galleria, timeline pinnata del metodo, lightbox a due colonne, cifre animate del Preventivo e ingresso staggered del drawer. Con `prefers-reduced-motion` viene mostrato il palazzo completato e la coreografia viene saltata.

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
