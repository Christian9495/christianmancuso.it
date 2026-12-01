import { getCollection, type CollectionEntry } from 'astro:content';
import { LINGUE, type Lingua } from '../config/sito';
import { urlVoce, type SezioneVoci } from '../config/rotte';
import { PRODUZIONE } from './ambiente';

type RaccoltaVoci = 'articoli' | 'progetti';
export type Voce<R extends RaccoltaVoci> = CollectionEntry<R>;

/** "it/benvenuto" → { lingua: 'it', chiave: 'benvenuto' } */
export function linguaEChiave(id: string): { lingua: Lingua; chiave: string } {
  const [lingua, ...resto] = id.split('/');
  if (!LINGUE.includes(lingua as Lingua)) {
    throw new Error(`Voce "${id}" fuori da una cartella di lingua (${LINGUE.join(', ')})`);
  }
  return { lingua: lingua as Lingua, chiave: resto.join('/') };
}

function pubblicabile(voce: Voce<RaccoltaVoci>): boolean {
  if (voce.data.bozza && PRODUZIONE) return false;
  if ('consensoCliente' in voce.data && !voce.data.consensoCliente) return false;
  return true;
}

export async function voci<R extends RaccoltaVoci>(raccolta: R, lingua?: Lingua): Promise<Voce<R>[]> {
  const tutte = (await getCollection(raccolta)) as Voce<R>[];
  return tutte
    .filter((v) => pubblicabile(v))
    .filter((v) => lingua === undefined || linguaEChiave(v.id).lingua === lingua);
}

export async function articoliRecenti(lingua: Lingua, quanti?: number): Promise<Voce<'articoli'>[]> {
  const elenco = (await voci('articoli', lingua)).sort(
    (a, b) => b.data.data.getTime() - a.data.data.getTime(),
  );
  return quanti === undefined ? elenco : elenco.slice(0, quanti);
}

export async function progettiOrdinati(lingua: Lingua): Promise<Voce<'progetti'>[]> {
  return (await voci('progetti', lingua)).sort((a, b) => a.data.ordine - b.data.ordine);
}

/** Percorsi della stessa voce nelle altre lingue, per hreflang e selettore della lingua. */
export function alternativiVoce<R extends RaccoltaVoci>(
  raccolta: R & SezioneVoci,
  voce: Voce<R>,
  tutte: Voce<R>[],
): Partial<Record<Lingua, string>> {
  const { chiave } = linguaEChiave(voce.id);
  const risultato: Partial<Record<Lingua, string>> = {};
  for (const altra of tutte) {
    const lc = linguaEChiave(altra.id);
    if (lc.chiave === chiave) risultato[lc.lingua] = urlVoce(raccolta, lc.lingua, altra.data.indirizzo);
  }
  return risultato;
}
