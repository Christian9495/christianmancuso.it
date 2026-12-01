/**
 * Cloudflare Pages Function: POST /api/contatti
 * Valida, invia una email al titolare tramite Brevo, rimanda alla pagina di
 * ringraziamento (303). Nessun dato salvato sul sito (ADR 0003).
 * Funziona senza JavaScript: è un normale invio di modulo HTML.
 */
import { validaContatto, origineAmmessa } from '../../src/lib/contatti';
import { url } from '../../src/config/rotte';

interface Env {
  BREVO_API_KEY?: string;
  CONTATTI_MITTENTE?: string;
  CONTATTI_DESTINATARIO?: string;
}

interface Contesto {
  request: Request;
  env: Env;
}

function rimanda(richiesta: Request, percorso: string): Response {
  return Response.redirect(new URL(percorso, richiesta.url).href, 303);
}

export async function onRequestPost({ request, env }: Contesto): Promise<Response> {
  const campi = Object.fromEntries(await request.formData());
  const lingua = campi.lingua === 'en' ? 'en' : 'it';
  const errore = `${url('contatti', lingua)}#errore`;

  if (!origineAmmessa(request.headers.get('Origin'), request.url)) {
    return new Response('Origine non ammessa', { status: 403 });
  }

  const esito = validaContatto(campi);
  // Al bot si risponde come se fosse andato tutto bene, senza inviare nulla.
  if (!esito.ok && esito.motivo === 'trappola') return rimanda(request, url('grazie', lingua));
  if (!esito.ok) return rimanda(request, errore);

  if (!env.BREVO_API_KEY || !env.CONTATTI_MITTENTE || !env.CONTATTI_DESTINATARIO) {
    console.error('contatti: configurazione email mancante');
    return rimanda(request, errore);
  }

  const { nome, email, messaggio } = esito.dati;
  const risposta = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { email: env.CONTATTI_MITTENTE, name: 'Sito' },
      to: [{ email: env.CONTATTI_DESTINATARIO }],
      replyTo: { email, name: nome },
      subject: `Nuovo messaggio dal sito (${lingua.toUpperCase()})`,
      textContent: `Da: ${nome} <${email}>\nLingua: ${lingua}\n\n${messaggio}\n`,
    }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);

  if (risposta === null || !risposta.ok) {
    // Nel log solo lo stato, mai i dati del messaggio (§6).
    console.error('contatti: invio fallito', risposta?.status ?? 'timeout');
    return rimanda(request, errore);
  }
  return rimanda(request, url('grazie', lingua));
}
