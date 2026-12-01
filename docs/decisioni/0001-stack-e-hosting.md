# 0001 · Stack e hosting

**Data:** 2026-12-01 · **Stato:** accettata

## Contesto

Sito personale K1, bilingue, con blog, portfolio, Instagram e in futuro podcast. Gestito da una persona tecnica. Budget ricorrente: solo il dominio. Il framework (§4) indica per K1 un sito statico; i due progetti di riferimento usano invece un kit PHP su hosting condiviso.

## Opzioni

1. **Astro statico su Cloudflare Pages.** Gratis, CDN, anteprime per ogni pull request, funzioni server per il modulo contatti.
2. Kit PHP del framework su hosting condiviso italiano: 30-150 €/anno, più manutenzione; avrebbe fatto da banco di prova per il prodotto per PMI.
3. Netlify o GitHub Pages: simili alla 1; GitHub Pages non ha funzioni server.

## Scelta

Opzione 1, con Astro 7 (ultima versione stabile) e TypeScript.

## Conseguenze

- Niente database: i contenuti sono Markdown in Git, che fa anche da backup.
- Il modulo contatti non salva nulla: invia un'email (ADR 0003).
- Cloudflare è un fornitore USA (Data Privacy Framework): dichiarato in `privacy.ts`. Accettabile perché il sito tratta solo dati D2 minimi.
- Il kit PHP per le PMI resta un prodotto separato, da sviluppare a parte.
- Limiti del piano gratuito in [registro-hosting.md](../registro-hosting.md).
