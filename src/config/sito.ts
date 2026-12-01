/**
 * Dati pubblici del sito: l'unico posto dove compaiono nome, dominio e profili.
 * Marchio = nome e cognome, dominio christianmancuso.it: vedi docs/decisioni/0004-marchio.md.
 */
export const LINGUE = ['it', 'en'] as const;
export type Lingua = (typeof LINGUE)[number];
export const LINGUA_PREDEFINITA: Lingua = 'it';

export const SITO = {
  marchio: 'Christian Mancuso',
  autore: 'Christian Mancuso',
  url: 'https://www.christianmancuso.it',
  email: 'ciao@christianmancuso.it',
  locale: { it: 'it_IT', en: 'en_US' } satisfies Record<Lingua, string>,
  descrizione: {
    it: 'Sviluppo web con l’intelligenza artificiale: progetti, diario e prodotti per piccole imprese.',
    en: 'Web development with artificial intelligence: projects, journal and products for small businesses.',
  } satisfies Record<Lingua, string>,
  ruolo: {
    it: 'Consulente informatico e sviluppatore',
    en: 'IT consultant and developer',
  } satisfies Record<Lingua, string>,
  /** Profili ufficiali: finiscono nel footer e in JSON-LD (sameAs). Vuoto = non mostrato. */
  profili: {
    instagram: '',
    github: '',
    linkedin: '',
  },
  /** Immagine social predefinita (1200x630, JPG o PNG). */
  ogImmagine: '/og/predefinita.png',
  /** Dati fiscali: da compilare quando l'attività sarà avviata (P.IVA obbligatoria nel footer). */
  partitaIva: '',
} as const;
