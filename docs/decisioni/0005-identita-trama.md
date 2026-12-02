# 0005 · Identità grafica "Trama" e tono del sito

**Data:** 2026-12-02 · **Stato:** accettata

## Contesto

La palette dello scheletro era provvisoria (ADR 0004). Serviva una veste moderna, viva e riconoscibile, lontana dai modelli già visti (gradienti, vetro, schede arrotondate). Il sito resta personale: portfolio dei progetti che curo, diario, social, contatti.

## Opzioni valutate

1. **Trama**: la metafora del telaio, con fili che si intrecciano.
2. Officina brutale: griglia a vista e blocchi pieni.
3. Campo magnetico: gradienti mobili e vetro, scartato perché troppo vicino a mode diffuse.

## Scelta

- **Trama.** Carta `#f2ede3`, inchiostro `#0d0d12`, vermiglio e cobalto. Token in `src/styles/tokens.css`. Il tema segue il sistema.
- **Tipografia** con font variabili ospitati sul sito (`@fontsource-variable`, licenza OFL):
  - Anybody per i titoli, con l'asse della larghezza animato;
  - Instrument Sans per il testo;
  - Martian Mono per le etichette.
- **Segno ricorrente**: il tessuto SVG di `src/components/Trama.astro`. Lo affiancano la cimosa (bordo tessuto), il filo vermiglio sotto le voci attive e le ombre piene dei pulsanti.
- **Movimento**: solo con `prefers-reduced-motion: no-preference`. L'inclinazione del telaio segue il puntatore e usa CSSOM, consentito dalla CSP.
- **Tono**: sito personale e professionale. Nessun riferimento all'uso dell'IA nei testi pubblici: resta solo nei file tecnici (`robots.txt`, `llms.txt`).

## Conseguenze

- Circa 290 KB di font in `dist`. Il browser scarica solo i sottoinsiemi latini che servono.
- `favicon.svg` e `scripts/og.mjs` ripetono i colori in esadecimale: sono file statici fuori dal CSS. Se cambia la palette, si aggiornano a mano.
- Il vermiglio chiaro (`--colore-vivo`, 3:1) si usa solo per decorazioni, testo grande e componenti, mai per testo normale.
