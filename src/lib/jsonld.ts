/**
 * Dati strutturati come funzioni pure (§5): un solo <script> con @graph.
 */
import { SITO, type Lingua } from '../config/sito';

type Nodo = Record<string, unknown>;

export function assoluto(percorso: string): string {
  return new URL(percorso, SITO.url).href;
}

export function idPersona(): string {
  return `${SITO.url}/#persona`;
}

export function nodoPersona(lingua: Lingua): Nodo {
  const sameAs = Object.values(SITO.profili).filter((p) => p !== '');
  return {
    '@type': 'Person',
    '@id': idPersona(),
    name: SITO.autore,
    jobTitle: SITO.ruolo[lingua],
    url: SITO.url,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function nodoSito(lingua: Lingua): Nodo {
  return {
    '@type': 'WebSite',
    '@id': `${SITO.url}/#sito`,
    url: SITO.url,
    name: SITO.marchio,
    description: SITO.descrizione[lingua],
    inLanguage: lingua,
    publisher: { '@id': idPersona() },
  };
}

export interface Briciola {
  nome: string;
  percorso: string;
}

export function nodoBriciole(briciole: Briciola[]): Nodo | null {
  if (briciole.length < 2) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: briciole.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.nome,
      item: assoluto(b.percorso),
    })),
  };
}

export interface DatiArticolo {
  titolo: string;
  descrizione: string;
  percorso: string;
  data: Date;
  aggiornato?: Date;
  lingua: Lingua;
}

export function nodoArticolo(a: DatiArticolo): Nodo {
  return {
    '@type': 'BlogPosting',
    headline: a.titolo,
    description: a.descrizione,
    url: assoluto(a.percorso),
    mainEntityOfPage: assoluto(a.percorso),
    inLanguage: a.lingua,
    datePublished: a.data.toISOString(),
    dateModified: (a.aggiornato ?? a.data).toISOString(),
    author: { '@id': idPersona() },
  };
}

/** Serializza il grafo evitando che "</script>" chiuda il tag (equivalente di JSON_HEX_TAG). */
export function grafo(nodi: (Nodo | null)[]): string {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodi.filter((n): n is Nodo => n !== null),
  });
  return json.replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}
