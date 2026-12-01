/**
 * Sitemap generata dalla tabella delle rotte e dai contenuti pubblicati (§5),
 * con le alternative di lingua (xhtml:link) e lastmod reale per le voci.
 */
import type { APIRoute } from 'astro';
import { LINGUE, type Lingua } from '../config/sito';
import { ROTTE, alternativi, url, type Vista } from '../config/rotte';
import { voci, linguaEChiave, alternativiVoce } from '../lib/contenuti';
import { assoluto } from '../lib/jsonld';

interface Voce {
  percorso: string;
  alternati: Partial<Record<Lingua, string>>;
  lastmod?: Date;
}

function esc(testo: string): string {
  return testo.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function riga(v: Voce): string {
  const link = LINGUE.filter((l) => v.alternati[l] !== undefined)
    .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(assoluto(v.alternati[l] as string))}"/>`)
    .join('');
  const lastmod = v.lastmod ? `<lastmod>${v.lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
  return `<url><loc>${esc(assoluto(v.percorso))}</loc>${lastmod}${link}</url>`;
}

export const GET: APIRoute = async () => {
  const elenco: Voce[] = [];

  for (const vista of Object.keys(ROTTE) as Vista[]) {
    if (!ROTTE[vista].sitemap) continue;
    for (const lingua of LINGUE) {
      elenco.push({ percorso: url(vista, lingua), alternati: alternativi(vista) });
    }
  }

  const articoli = (await voci('articoli')).filter((a) => !a.data.bozza);
  for (const a of articoli) {
    const { lingua } = linguaEChiave(a.id);
    const alternati = alternativiVoce('articoli', a, articoli);
    elenco.push({ percorso: alternati[lingua] as string, alternati, lastmod: a.data.aggiornato ?? a.data.data });
  }

  const progetti = (await voci('progetti')).filter((p) => !p.data.bozza);
  for (const p of progetti) {
    const { lingua } = linguaEChiave(p.id);
    const alternati = alternativiVoce('progetti', p, progetti);
    elenco.push({ percorso: alternati[lingua] as string, alternati });
  }

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    elenco.map(riga).join('\n') +
    '\n</urlset>\n';

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
