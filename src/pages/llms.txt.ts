/** Indice per gli assistenti IA (convenzione /llms.txt, §5 GEO). */
import type { APIRoute } from 'astro';
import { SITO } from '../config/sito';
import { url, urlVoce } from '../config/rotte';
import { articoliRecenti, progettiOrdinati } from '../lib/contenuti';
import { assoluto } from '../lib/jsonld';

export const GET: APIRoute = async () => {
  const articoli = (await articoliRecenti('it')).filter((a) => !a.data.bozza);
  const progetti = (await progettiOrdinati('it')).filter((p) => !p.data.bozza);
  const righe = [
    `# ${SITO.marchio}`,
    '',
    `> ${SITO.descrizione.it} (${SITO.autore}, ${SITO.ruolo.it})`,
    '',
    '## Pagine',
    `- [Chi sono](${assoluto(url('chiSono', 'it'))})`,
    `- [Portfolio](${assoluto(url('portfolio', 'it'))})`,
    `- [Diario](${assoluto(url('diario', 'it'))})`,
    `- [Contatti](${assoluto(url('contatti', 'it'))})`,
    `- [English version](${assoluto(url('home', 'en'))})`,
    '',
    '## Progetti',
    ...progetti.map((p) => `- [${p.data.titolo}](${assoluto(urlVoce('progetti', 'it', p.data.indirizzo))}): ${p.data.descrizione}`),
    '',
    '## Diario',
    ...articoli.map((a) => `- [${a.data.titolo}](${assoluto(urlVoce('articoli', 'it', a.data.indirizzo))}): ${a.data.descrizione}`),
  ];
  return new Response(righe.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
