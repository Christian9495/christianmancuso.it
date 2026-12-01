# Checklist per fasi (§19, filtrata per K1 statico)

Le voci che non si applicano sono barrate con il motivo.

## Fase 0: capire

- [x] Questionario §18 blocchi A-D completato, contesto K1 e pesi fissati
- [ ] Account a tuo nome per dominio, Cloudflare, GitHub, Brevo, Instagram, Meta for Developers
- [x] Nome del marchio (nome e cognome) e tono scritti (ADR 0004)
- [x] Dove girano lint e test: CI su GitHub e Docker sull'altro PC
- [ ] Regole dei commit decise (proposta in CLAUDE.md)
- [x] Modello dei trattamenti in bozza (`src/config/privacy.ts`)

## Fase 1: hosting

- ~~Backup e bonifica del sito esistente~~ — non esiste un sito precedente
- ~~Pagina di diagnosi PHP, versione DB, `.htaccess`~~ — hosting statico, nessun PHP né DB
- [ ] Dominio christianmancuso.it registrato a tuo nome, DNS su Cloudflare, HTTPS, www come host canonico
- [ ] Email del dominio: SPF, DKIM, DMARC

## Fase 2: scheletro

- [x] Repository con `.gitattributes`, `.editorconfig`, lock delle dipendenze
- [x] Tipi rigorosi (`astro check`) e test (Vitest)
- [x] CSP con hash (meta) + header di sicurezza (`_headers`)
- [x] Tabella unica delle rotte con sitemap, hreflang e 301
- [x] Layout con meta, OG, canonical, JSON-LD, noindex fuori produzione
- [x] Token CSS, tema scuro senza lampo, JS a `data-*`
- ~~Chiavi per scopo, schema DB, tabelle notifiche~~ — nessun DB, nessun segreto applicativo oltre alle chiavi API

## Fase 3: funzioni

- [ ] Testi reali di Chi sono, primo articolo, primo caso studio
- [ ] Consenso scritto dei clienti per i casi studio
- [ ] Instagram collegato
- [ ] Prova del modulo contatti in anteprima
- [ ] WCAG 2.2 AA verificato: tastiera, NVDA, zoom 200%, tema scuro
- [x] Immagine social con il nome

## Fase 4: messa online

- [ ] `main` protetto, pull request piccole
- [ ] Variabili di produzione su Cloudflare
- [ ] Header verificati (Observatory, SSL Labs), Lighthouse ≥ 95
- [ ] Search Console, Bing, Test dei risultati avanzati, Sharing Debugger
- [ ] Informativa privacy validata, `PRIVACY_BOZZA = false`
- [ ] Controllo dei link e dell'accessibilità in CI (Pa11y o axe), da aggiungere

## Fase 5: manutenzione

- [ ] In calendario: pulizia della casella dei contatti (180 giorni), revisione delle dipendenze (Dependabot mensile), controllo annuale dell'informativa
