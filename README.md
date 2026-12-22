# HMZ Edilizia · Finiture

Sito di **HMZ s.r.l.s — Abdelaziz Mohamed**. Lavori residenziali a Milano e provincia: ristrutturazioni di bagni e appartamenti, cartongesso, cappotto termico, rasatura / gesso finto / pittura, e riparazioni per umidità, infiltrazioni e crepe. In Italia dal 2015, impresa da 3 anni.

Repository: [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile)

Il sistema visivo è documentato in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). I token CSS sono in `app/tokens.css`.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4
- Video Hero di un lavoro interno reale

## Contatti

- Telefono / WhatsApp: `+39 366 166 3347` (`tel:+393661663347`, `https://wa.me/393661663347`)
- Email: `edilehmz@gmail.com`
- Zona operativa: Milano e provincia

## Struttura

Pagina unica in italiano:

1. Navbar a pillola con marchio HMZ, sezioni e CTA `Parliamone`
2. Hero giallo con titolo `Case, bagni, interni. Fatti bene.` e video di cantiere
3. Servizi `Dove possiamo intervenire.`
4. Lavori `Il lavoro, passo dopo passo.` con galleria e lightbox
5. Metodo `Un percorso chiaro.`
6. Azienda con i dati reali dell'impresa
7. Fascia `Hai un lavoro da fare?`
8. Footer nero con logo bianco, telefono, email e zona operativa

I recapiti reali sono in `lib/contact.ts`. Il video Hero è `public/video/hero-work.mp4`, con poster `public/images/hero-poster.jpg`. Le fotografie sono in `public/images/`. I loghi sono in `public/brand/`.

## Sviluppo locale

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
npm start
```

## Vercel

App Next.js standard. Importare [`kallebesiqueira-dev/hmz-edile`](https://github.com/kallebesiqueira-dev/hmz-edile) su Vercel, lasciare il comando di build `npm run build` e pubblicare. Non servono variabili d'ambiente.
