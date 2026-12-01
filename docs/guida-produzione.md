# Guida di produzione

## 1. Repository GitHub

1. Crea il repository (privato o pubblico) e fai push del ramo `main`.
2. Proteggi `main`: pull request obbligatoria e controllo **CI / verifica** verde.

## 2. Cloudflare Pages

1. Dashboard Cloudflare → Workers & Pages → Create → Pages → collega il repository GitHub.
2. Build: comando `npm run build`, cartella di output `dist`, Node `22` (variabile `NODE_VERSION=22`).
3. Variabili di **Production** (solo per il ramo `main`):
   - `SITO_PRODUZIONE` = `1`
   - `BREVO_API_KEY` (cifrata), `CONTATTI_MITTENTE`, `CONTATTI_DESTINATARIO`
4. Variabili di **Preview**: nessuna `SITO_PRODUZIONE`. Le anteprime restano noindex con robots bloccante.
5. Dominio personalizzato: aggiungi `www.<dominio>` e il redirect 301 dal dominio senza `www` (Rules → Redirect Rules).
6. Web Analytics: attivalo per il sito (senza cookie). Se usi il beacon JS, aggiungi `https://static.cloudflareinsights.com` a `script-src` e `https://cloudflareinsights.com` a `connect-src` in `astro.config.ts`.

## 3. Email

1. Brevo: crea l'account, verifica il dominio (SPF, DKIM e DMARC sul DNS di Cloudflare), crea una chiave API con il solo permesso di invio.
2. Il mittente (`CONTATTI_MITTENTE`) deve essere un indirizzo del dominio verificato.
3. Per ricevere su `ciao@<dominio>` senza costi: Cloudflare Email Routing verso la tua casella.

## 4. Instagram

1. Account professionale (Business o Creator).
2. Meta for Developers: crea un'app con il prodotto "Instagram API with Instagram Login", permesso `instagram_business_basic`, e genera un token long-lived.
3. GitHub → Settings → Secrets → Actions: `IG_TOKEN`.
4. Per il rinnovo automatico: crea un token fine-grained limitato al repository, con "Secrets: read and write", e salvalo come `GH_PAT`.
5. Avvia a mano il workflow **Instagram** (Actions → Run workflow) e controlla la pagina `/social/` nell'anteprima.

## 5. Dopo la prima messa online (§5)

- Google Search Console e Bing Webmaster Tools: proprietà di dominio, invio di `/sitemap.xml`.
- Test dei risultati avanzati su home, articolo e progetto.
- Sharing Debugger di Facebook, anteprima su LinkedIn e WhatsApp.
- securityheaders.com / Mozilla Observatory e SSL Labs.
- Lighthouse ≥ 95 su SEO, accessibilità e best practice.
