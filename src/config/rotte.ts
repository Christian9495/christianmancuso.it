import { LINGUE, type Lingua } from './sito';

/**
 * Tabella unica delle rotte (principio 1 del framework ATE).
 * Da qui nascono pagine, menu, sitemap, hreflang e redirect 301.
 */
export type Vista =
  | 'home'
  | 'chiSono'
  | 'adesso'
  | 'portfolio'
  | 'diario'
  | 'social'
  | 'contatti'
  | 'grazie'
  | 'privacy';

export interface Rotta {
  percorsi: Record<Lingua, string>;
  /** Posizione nel menu principale; assente = fuori menu. */
  menu?: number;
  sitemap: boolean;
  noindex?: boolean;
}

export const ROTTE: Record<Vista, Rotta> = {
  home: { percorsi: { it: '/', en: '/en/' }, sitemap: true },
  chiSono: { percorsi: { it: '/chi-sono/', en: '/en/about/' }, menu: 1, sitemap: true },
  adesso: { percorsi: { it: '/adesso/', en: '/en/now/' }, menu: 2, sitemap: true },
  portfolio: { percorsi: { it: '/portfolio/', en: '/en/portfolio/' }, menu: 3, sitemap: true },
  diario: { percorsi: { it: '/diario/', en: '/en/journal/' }, menu: 4, sitemap: true },
  social: { percorsi: { it: '/social/', en: '/en/social/' }, menu: 5, sitemap: true },
  contatti: { percorsi: { it: '/contatti/', en: '/en/contact/' }, menu: 6, sitemap: true },
  grazie: { percorsi: { it: '/contatti/grazie/', en: '/en/contact/thanks/' }, sitemap: false, noindex: true },
  privacy: { percorsi: { it: '/privacy/', en: '/en/privacy/' }, sitemap: true },
};

/** Sezioni che contengono voci di dettaglio: percorso = base della vista + slug. */
export const SEZIONI_VOCI = {
  articoli: 'diario',
  progetti: 'portfolio',
} as const satisfies Record<string, Vista>;

export type SezioneVoci = keyof typeof SEZIONI_VOCI;

/** Vecchi indirizzi → nuovi (301). Si aggiunge qui, mai a mano su Cloudflare. */
export const REDIRECT: Record<string, string> = {
  // '/blog/': '/diario/',
};

export function url(vista: Vista, lingua: Lingua): string {
  return ROTTE[vista].percorsi[lingua];
}

export function urlVoce(sezione: SezioneVoci, lingua: Lingua, slug: string): string {
  return `${url(SEZIONI_VOCI[sezione], lingua)}${slug}/`;
}

/** Converte un percorso nel parametro della rotta [...percorso] di Astro. */
export function parametro(percorso: string): string | undefined {
  const pulito = percorso.replace(/^\/+|\/+$/g, '');
  return pulito === '' ? undefined : pulito;
}

export function vociMenu(): Vista[] {
  return (Object.keys(ROTTE) as Vista[])
    .filter((v) => ROTTE[v].menu !== undefined)
    .sort((a, b) => (ROTTE[a].menu ?? 0) - (ROTTE[b].menu ?? 0));
}

export function alternativi(vista: Vista): Record<Lingua, string> {
  return Object.fromEntries(LINGUE.map((l) => [l, url(vista, l)])) as Record<Lingua, string>;
}

export function righeRedirect(): string[] {
  return Object.entries(REDIRECT).map(([da, a]) => `${da} ${a} 301`);
}
