import rss from '@astrojs/rss';
import { SITO, type Lingua } from '../config/sito';
import { urlVoce } from '../config/rotte';
import { articoliRecenti } from './contenuti';

export async function feedArticoli(lingua: Lingua): Promise<Response> {
  const articoli = await articoliRecenti(lingua);
  return rss({
    title: SITO.marchio,
    description: SITO.descrizione[lingua],
    site: SITO.url,
    items: articoli.map((a) => ({
      title: a.data.titolo,
      description: a.data.descrizione,
      pubDate: a.data.data,
      link: urlVoce('articoli', lingua, a.data.indirizzo),
      categories: a.data.tag,
    })),
    customData: `<language>${lingua}</language>`,
  });
}
