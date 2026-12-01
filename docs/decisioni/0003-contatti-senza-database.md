# 0003 · Modulo contatti senza database

**Data:** 2026-12-01 · **Stato:** accettata · **Deroga a:** §6 "email di notifica senza dati personali"

## Contesto

Il framework vuole notifiche email senza dati personali, con un link all'area riservata dove il messaggio è salvato. Questo sito non ha area riservata né database.

## Scelta

`functions/api/contatti.ts` valida il modulo e invia il messaggio completo, tramite Brevo (UE), solo alla casella del titolare, con `Reply-To` del mittente. Nulla resta sul sito; nei log solo l'esito dell'invio.

Difese: controllo dell'`Origin` (CSRF), campo trappola, lunghezze massime. Da aggiungere se arriva spam: regola di rate limiting di Cloudflare su `/api/contatti`, poi Turnstile in modalità non interattiva.

## Conseguenze

- La casella email è l'unico archivio: la conservazione di 180 giorni (dichiarata in `privacy.ts`) è una pulizia manuale da mettere in calendario.
- Se un giorno servirà un'area riservata, i messaggi andranno in un database (Cloudflare D1) e l'email diventerà una notifica neutra.
