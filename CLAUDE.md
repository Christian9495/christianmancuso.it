# Regole per lo sviluppo con l'IA

Sito personale statico (Astro 7, Cloudflare Pages), progettato con il Framework ATE, contesto K1. Leggi il README per la mappa dei file.

## Vincoli che non si negoziano

- **Un posto per ogni cosa.** Rotte solo in `src/config/rotte.ts`, dati del sito solo in `src/config/sito.ts`, privacy solo in `src/config/privacy.ts`, testi dell'interfaccia solo in `src/i18n/ui.ts`, colori solo in `src/styles/tokens.css`. Non duplicare un valore altrove.
- **Bilingue sempre.** Ogni testo e ogni contenuto esiste in `it` e `en`. Una voce nuova si crea in entrambe le cartelle con lo stesso nome di file.
- **Niente inline.** Vietati `style="..."`, `onclick=` e simili, `set:html` (tranne il JSON-LD nel layout), `'unsafe-inline'`. I comportamenti JS stanno in `public/js/sito.js`, agganciati a `data-*`, e il sito deve funzionare senza JS.
- **Nessuna terza parte nel browser.** Niente script, font, iframe o pixel esterni. Instagram e simili si copiano in locale da uno script in CI.
- **Cookie e localStorage.** Ogni chiave nuova va dichiarata in `ARCHIVIAZIONI` di `privacy.ts` (un test lo verifica). Ogni dato personale nuovo va dichiarato in `TRATTAMENTI`, con tempo di conservazione, e si alza `PRIVACY_VERSIONE`.
- **Mai dati personali reali** in repository, chat, test o dati di prova. Email di esempio: `@esempio.it`.
- **Accessibilità WCAG 2.2 AA.** Un solo `h1`, gerarchia dei titoli senza salti, `label` su ogni campo, aree cliccabili ≥ 24 px (44 px sui controlli), focus visibile, contrasto verificato sui token in entrambi i temi.
- **SEO dai dati.** Titoli ≤ 70 caratteri, descrizioni 50-160: lo schema dei contenuti lo impone. URL nuovi solo dalla tabella delle rotte; se un URL cambia, aggiungi un `REDIRECT`.

## Prima di dire "fatto"

```sh
node scripts/controlli.mjs && npm run verifica
```

La CSP è attiva solo in `build`/`preview`, non in `dev`: le modifiche a script e stili si verificano con `npm run build && npm run preview`.

## Commit

Messaggi in italiano, all'imperativo, piccoli e frequenti (errore n. 5 del framework: merge request enormi). Una decisione difficile da cambiare va in `docs/decisioni/NNNN-titolo.md`.
