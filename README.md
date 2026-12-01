# Sito personale

Sito personale bilingue (IT/EN) con portfolio, diario dello sviluppo con l'IA, blog personale, sezione Social con Instagram e, in v2, podcast. Progettato con il **Framework ATE** (contesto K1), sviluppato con l'intelligenza artificiale.

- **Stack:** Astro 7, sito statico, TypeScript. Nessun framework JS lato client.
- **Hosting:** Cloudflare Pages (con Pages Functions per il modulo contatti).
- **CI:** GitHub Actions. **Costo ricorrente:** solo il dominio.
- **Privacy:** nessun cookie, nessun banner. Instagram copiato in locale.

Le scelte sono motivate in [docs/decisioni](docs/decisioni/) e il profilo del progetto è in [docs/profilo-ate.md](docs/profilo-ate.md).

## Avvio

Serve Node 22 (vedi `.nvmrc`). Tre modi equivalenti:

```sh
npm ci && npm run dev                          # Node 22 installato
docker compose up                              # solo Docker
# oppure "Reopen in Container" in VS Code      # devcontainer
```

Il sito gira su http://localhost:4321.

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Server di sviluppo |
| `npm run verifica` | Tipi, test e build: lo stesso della CI |
| `npm test` | Test unitari (Vitest) |
| `node scripts/controlli.mjs` | Blocca `style="`, `onclick=`, `console.log`, `unsafe-inline` |
| `npm run build && npm run preview` | Build e anteprima (la CSP funziona solo qui, non in dev) |
| `node scripts/og.mjs` | Rigenera l'immagine social predefinita |
| `IG_TOKEN=... npm run instagram` | Copia gli ultimi post Instagram |

## Dove sta cosa

Un posto per ogni cosa (principio 1 del framework):

| Cosa | Dove |
|---|---|
| Nome, dominio, email, profili social, P.IVA | `src/config/sito.ts` |
| Pagine, URL in ogni lingua, menu, redirect 301 | `src/config/rotte.ts` |
| Informativa, fornitori, cookie, tempi di conservazione | `src/config/privacy.ts` |
| Testi dell'interfaccia IT/EN | `src/i18n/ui.ts` |
| Colori, spazi, tipografia | `src/styles/tokens.css` |
| Articoli, progetti, podcast, pagine | `src/content/<raccolta>/<it\|en>/<chiave>.md` |
| Vista di ogni pagina | `src/viste/` |
| Modulo contatti (server) | `functions/api/contatti.ts` |
| Header di sicurezza e cache | `public/_headers` |

Tutte le pagine nascono da `src/pages/[...percorso].astro`, che legge la tabella delle rotte e le raccolte. Per aggiungere una pagina: rotta in `rotte.ts`, vista in `src/viste/`, testi in `ui.ts`.

## Scrivere un articolo

Crea **due** file con lo stesso nome, uno per lingua:

```
src/content/articoli/it/mio-articolo.md
src/content/articoli/en/mio-articolo.md
```

```yaml
---
titolo: Titolo fino a 70 caratteri
descrizione: Tra 50 e 160 caratteri, diventa la meta description.
indirizzo: titolo-nell-url-in-questa-lingua
data: 2026-12-01
categoria: diario-ia   # oppure: personale
tag: [ia, astro]
bozza: true            # visibile nelle anteprime, nascosto in produzione
---
```

Un test fallisce se manca la traduzione o se data e bozza non coincidono tra le lingue.

## Documentazione

- [CLAUDE.md](CLAUDE.md): regole per chi sviluppa con l'IA
- [docs/guida-produzione.md](docs/guida-produzione.md): messa online, Cloudflare, Brevo, Instagram
- [docs/checklist.md](docs/checklist.md): checklist §19 filtrata per questo progetto
- [docs/registro-hosting.md](docs/registro-hosting.md): limiti misurati dei servizi
- [docs/decisioni/](docs/decisioni/): registro delle decisioni (ADR)
