# Registro dei limiti dei servizi

Principio 7: l'hosting è ostile. Si misura, si annota con la data, si aggira nel codice. Valori dichiarati dai fornitori, **da verificare** alla prima messa online.

| Servizio | Limite (piano gratuito) | Impatto | Data |
|---|---|---|---|
| Cloudflare Pages | 25 MB per file | Audio dei podcast su R2, non nel repository | 2026-12-01 |
| Cloudflare Pages | 20.000 file per deploy | Nessuno per ora | 2026-12-01 |
| Cloudflare Pages | 500 build al mese | Instagram ogni 6 ore = circa 120 build al mese, solo se ci sono post nuovi | 2026-12-01 |
| Pages Functions | 100.000 richieste al giorno | Solo `/api/contatti` | 2026-12-01 |
| Cloudflare R2 | 10 GB di spazio, traffico in uscita gratuito | Circa 150 episodi da 60 MB | 2026-12-01 |
| GitHub Actions | 2.000 minuti al mese (repository privato), illimitati se pubblico | CI circa 3 minuti, Instagram circa 1 minuto ogni 6 ore | 2026-12-01 |
| Brevo | 300 email al giorno | Abbondante per i contatti | 2026-12-01 |
| Instagram API | Token long-lived di 60 giorni | Rinnovo mensile automatico (`instagram-token.yml`) | 2026-12-01 |

## Postazione di sviluppo

| Macchina | Stato | Data |
|---|---|---|
| PC di lavoro | Node 10 (troppo vecchio), niente PHP né Docker: niente build locale, si verifica in CI | 2026-12-01 |
| Altro PC | Docker: `compose.yaml` o devcontainer | da verificare |
