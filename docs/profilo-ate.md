# Profilo ATE del progetto

Uscita del questionario §18, 1° dicembre 2026.

## Profilo

- **Contesto:** K1 (sito personale, portfolio, blog). Diventa K1 + K3 quando l'attività per le PMI sarà avviata.
- **Identità:** nome e cognome come marchio, dominio christianmancuso.it (ADR 0004). Tono: "tu", informale.
- **Forma giuridica:** non ancora. Il sito è personale, non un'offerta commerciale; P.IVA nel footer quando ci sarà.
- **Obiettivi a 12 mesi:** portfolio e racconto pubblico dello sviluppo con l'IA; poi contatti con PMI locali, quindi nazionali.
- **Lingue:** italiano e inglese da subito.
- **Stile:** affidabile e chiaro, ma moderno e sperimentale, con un tocco personale.
- **Sviluppo:** con Claude Code su questa postazione (senza build locale); test con Docker e CI/CD da un altro PC. Repository su GitHub.
- **Budget ricorrente:** solo il dominio.

## Pesi (§2) corretti

| Pilastro | Peso | Nota |
|---|---|---|
| Costo ricorrente basso | 5 | Budget: solo il dominio |
| Prestazioni | 4 | Sito statico |
| Facilità di gestione | 4 | Gestisce una persona tecnica: Markdown in Git |
| SEO | 3 → 4 quando arriveranno le PMI | SEO locale predisposta |
| Accessibilità | 3 | Default WCAG 2.2 AA comunque |
| Privacy, sicurezza dei dati | 2 | Pochi dati: solo il modulo contatti |

## Assunzioni (default applicati)

- Meno di 10.000 visite al mese, nessun picco.
- Nessun dato art. 9; nessun utente registrato; nessuna area riservata.
- Nessun banner cookie: statistiche Cloudflare senza cookie, nessuna terza parte nel browser.
- Crawler IA ammessi (ADR 0002).
- RPO 24 h / RTO 4 h: il repository è il backup (contenuti in Git).

## Moduli per fase

| Modulo | Fase | Cosa è predisposto oggi |
|---|---|---|
| Chi sono, Portfolio, Diario/Blog, Contatti, Privacy | MVP | Fatto nello scheletro |
| Social con Instagram (copia locale) | MVP | Connettore e workflow; manca il token |
| RSS IT/EN | MVP | Fatto |
| Podcast (audio su R2, feed per Spotify/Apple) | v2 | Schema della raccolta, CSP `media-src` |
| Newsletter email (Brevo, doppio opt-in) | v2 | Trattamento in `privacy.ts` (inattivo) |
| Questionario ATE interattivo | v2 | — |
| Pagine servizi per PMI, LocalBusiness, prenotazione call | Futuro | Rotte e JSON-LD estendibili |

## Conflitti e soluzioni

1. **Instagram "dinamico" e zero cookie:** nessun widget; copia locale ogni 6 ore da GitHub Actions.
2. **Nessuna build sulla postazione (Node 10):** verifica in CI e nelle anteprime di Cloudflare Pages; devcontainer e Docker Compose per l'altro PC.
3. **IT + EN subito:** test che fallisce se manca una traduzione.
4. **Podcast con ospiti:** liberatoria obbligatoria nello schema; trascrizione per l'accessibilità.
5. **Marchio:** risolto con nome e cognome (ADR 0004). I prodotti per PMI avranno un marchio proprio.

## Domande aperte

- Consenso scritto dei clienti per i casi studio vibosalus.com e ccgcsvibo.it.
- Indirizzo email del dominio: `ciao@christianmancuso.it` via Cloudflare Email Routing verso la casella personale?
