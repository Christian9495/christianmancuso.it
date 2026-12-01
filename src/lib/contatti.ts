/**
 * Regole del modulo contatti come funzione pura, condivisa tra la pagina
 * (attributi HTML) e la funzione server (functions/api/contatti.ts).
 */
export const LIMITI = {
  nome: 100,
  email: 254,
  messaggio: 4000,
} as const;

/** Nome del campo trappola per i bot: deve arrivare vuoto. */
export const CAMPO_TRAPPOLA = 'sito_web';

export interface Messaggio {
  nome: string;
  email: string;
  messaggio: string;
  lingua: 'it' | 'en';
}

export type Esito =
  | { ok: true; dati: Messaggio }
  | { ok: false; motivo: 'trappola' | 'campi' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function testo(valore: unknown, max: number): string {
  if (typeof valore !== 'string') return '';
  return valore.replace(/\r\n/g, '\n').trim().slice(0, max);
}

export function validaContatto(campi: Record<string, unknown>): Esito {
  if (testo(campi[CAMPO_TRAPPOLA], 200) !== '') return { ok: false, motivo: 'trappola' };

  const nome = testo(campi.nome, LIMITI.nome);
  const email = testo(campi.email, LIMITI.email);
  const messaggio = testo(campi.messaggio, LIMITI.messaggio);
  const lingua = campi.lingua === 'en' ? 'en' : 'it';

  if (nome.length < 2 || !EMAIL.test(email) || messaggio.length < 10) {
    return { ok: false, motivo: 'campi' };
  }
  return { ok: true, dati: { nome, email, messaggio, lingua } };
}

/** Accetta solo POST dallo stesso sito (difesa CSRF per un modulo senza sessione). */
export function origineAmmessa(origin: string | null, urlRichiesta: string): boolean {
  if (origin === null) return false;
  try {
    return new URL(origin).host === new URL(urlRichiesta).host;
  } catch {
    return false;
  }
}
