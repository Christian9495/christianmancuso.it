import { describe, expect, it } from 'vitest';
import { LINGUE, LINGUA_PREDEFINITA } from '../src/config/sito';
import { REDIRECT, ROTTE, parametro, righeRedirect, url, urlVoce, vociMenu, type Vista } from '../src/config/rotte';

const viste = Object.keys(ROTTE) as Vista[];
const tutti = viste.flatMap((v) => LINGUE.map((l) => url(v, l)));

describe('tabella delle rotte', () => {
  it('ogni vista ha un percorso per ogni lingua', () => {
    for (const v of viste) for (const l of LINGUE) expect(ROTTE[v].percorsi[l]).toBeTruthy();
  });

  it('i percorsi sono unici', () => {
    expect(new Set(tutti).size).toBe(tutti.length);
  });

  it('i percorsi iniziano e finiscono con / e sono minuscoli senza estensione', () => {
    for (const p of tutti) expect(p).toMatch(/^\/([a-z0-9-]+\/)*$/);
  });

  it('le lingue non predefinite hanno il prefisso della lingua', () => {
    for (const v of viste) {
      for (const l of LINGUE.filter((x) => x !== LINGUA_PREDEFINITA)) {
        expect(url(v, l).startsWith(`/${l}/`)).toBe(true);
      }
    }
  });

  it('il menu è ordinato e senza duplicati', () => {
    const menu = vociMenu();
    expect(menu[0]).toBe('chiSono');
    expect(new Set(menu).size).toBe(menu.length);
  });

  it('parametro della rotta catch-all', () => {
    expect(parametro('/')).toBeUndefined();
    expect(parametro('/en/about/')).toBe('en/about');
  });

  it('url delle voci', () => {
    expect(urlVoce('articoli', 'it', 'primo')).toBe('/diario/primo/');
    expect(urlVoce('articoli', 'en', 'first')).toBe('/en/journal/first/');
  });

  it('i redirect non puntano a sé stessi e diventano 301', () => {
    for (const [da, a] of Object.entries(REDIRECT)) expect(da).not.toBe(a);
    for (const r of righeRedirect()) expect(r.endsWith(' 301')).toBe(true);
  });
});
