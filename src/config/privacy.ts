/**
 * Privacy dal codice (§6 del framework ATE): la pagina /privacy si genera da qui.
 * Ogni modifica a testi, fornitori o tempi alza PRIVACY_VERSIONE e la data.
 * I testi restano in BOZZA finché il titolare non li valida.
 */
import type { Lingua } from './sito';

export const PRIVACY_VERSIONE = '2026-1';
export const PRIVACY_DATA = '2026-12-01';
export const PRIVACY_BOZZA = true;

type Testo = Record<Lingua, string>;

export interface Fornitore {
  chiave: string;
  nome: string;
  ruolo: Testo;
  sede: string;
  trasferimento: Testo | null;
}

export const FORNITORI: Fornitore[] = [
  {
    chiave: 'cloudflare',
    nome: 'Cloudflare, Inc.',
    ruolo: { it: 'Hosting, CDN, statistiche senza cookie', en: 'Hosting, CDN, cookieless analytics' },
    sede: 'USA',
    trasferimento: { it: 'EU-US Data Privacy Framework', en: 'EU-US Data Privacy Framework' },
  },
  {
    chiave: 'brevo',
    nome: 'Sendinblue SAS (Brevo)',
    ruolo: { it: 'Invio delle email del modulo contatti', en: 'Delivery of contact form emails' },
    sede: 'Francia (UE)',
    trasferimento: null,
  },
];

export interface Trattamento {
  chiave: string;
  attivo: boolean;
  finalita: Testo;
  base: Testo;
  dati: Testo;
  fornitori: string[];
  /** Tempo di conservazione in giorni; null = spiegato in `nota`. */
  conservazioneGiorni: number | null;
  nota?: Testo;
}

export const TRATTAMENTI: Trattamento[] = [
  {
    chiave: 'contatti',
    attivo: true,
    finalita: {
      it: 'Rispondere ai messaggi inviati dal modulo contatti',
      en: 'Replying to messages sent through the contact form',
    },
    base: {
      it: 'Misure precontrattuali o risposta a una richiesta, art. 6.1.b GDPR',
      en: 'Pre-contractual measures or reply to a request, Art. 6(1)(b) GDPR',
    },
    dati: { it: 'Nome, email, testo del messaggio', en: 'Name, email, message text' },
    fornitori: ['cloudflare', 'brevo'],
    conservazioneGiorni: 180,
    nota: {
      it: 'Il messaggio non viene salvato sul sito: arriva solo nella casella email del titolare, che lo cancella entro 180 giorni.',
      en: 'The message is not stored on the website: it only reaches the owner’s mailbox, where it is deleted within 180 days.',
    },
  },
  {
    chiave: 'statistiche',
    attivo: true,
    finalita: {
      it: 'Statistiche di visita aggregate, senza cookie',
      en: 'Aggregated visit statistics, without cookies',
    },
    base: { it: 'Legittimo interesse, art. 6.1.f GDPR', en: 'Legitimate interest, Art. 6(1)(f) GDPR' },
    dati: {
      it: 'Pagina visitata, provenienza, tipo di dispositivo; nessun identificativo persistente',
      en: 'Visited page, referrer, device type; no persistent identifier',
    },
    fornitori: ['cloudflare'],
    conservazioneGiorni: 180,
  },
  {
    chiave: 'newsletter',
    attivo: false,
    finalita: { it: 'Invio della newsletter a chi si iscrive', en: 'Sending the newsletter to subscribers' },
    base: { it: 'Consenso con doppia conferma, art. 6.1.a GDPR', en: 'Double opt-in consent, Art. 6(1)(a) GDPR' },
    dati: { it: 'Email', en: 'Email' },
    fornitori: ['brevo'],
    conservazioneGiorni: null,
    nota: { it: 'Fino alla disiscrizione.', en: 'Until you unsubscribe.' },
  },
];

export interface Archiviazione {
  nome: string;
  tipo: 'cookie' | 'localStorage';
  tecnico: boolean;
  scopo: Testo;
  durata: Testo;
}

/** Ogni cookie o chiave di localStorage usata dal sito va qui: un test lo verifica. */
export const ARCHIVIAZIONI: Archiviazione[] = [
  {
    nome: 'tema',
    tipo: 'localStorage',
    tecnico: true,
    scopo: { it: 'Ricorda la scelta tra tema chiaro e scuro', en: 'Remembers the light or dark theme choice' },
    durata: { it: 'Finché non la cancelli dal browser', en: 'Until you clear it from your browser' },
  },
];
