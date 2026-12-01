import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LINGUE } from '../src/config/sito';
import { DIZIONARI } from '../src/i18n/ui';

const RACCOLTE = ['articoli', 'progetti', 'podcast', 'pagine'];

function chiavi(raccolta: string, lingua: string): string[] {
  const cartella = `src/content/${raccolta}/${lingua}`;
  if (!existsSync(cartella)) return [];
  return readdirSync(cartella).filter((f) => f.endsWith('.md')).sort();
}

describe('sito bilingue', () => {
  it.each(RACCOLTE)('ogni voce di "%s" esiste in tutte le lingue', (raccolta) => {
    const [prima, ...altre] = LINGUE;
    const riferimento = chiavi(raccolta, prima);
    for (const l of altre) expect(chiavi(raccolta, l), `${raccolta}/${l}`).toEqual(riferimento);
  });

  it('le voci tradotte condividono date e stato di bozza', () => {
    for (const raccolta of RACCOLTE) {
      for (const file of chiavi(raccolta, 'it')) {
        const campo = (l: string, nome: string) =>
          readFileSync(`src/content/${raccolta}/${l}/${file}`, 'utf8').match(new RegExp(`^${nome}:\\s*(.+)$`, 'm'))?.[1];
        for (const nome of ['data', 'bozza', 'anno', 'episodio']) {
          expect(campo('en', nome), `${raccolta}/${file} ${nome}`).toBe(campo('it', nome));
        }
      }
    }
  });

  it('nessun testo dell’interfaccia è vuoto', () => {
    for (const l of LINGUE) {
      for (const [chiave, testo] of Object.entries(DIZIONARI[l])) expect(testo.trim(), `${l} ${chiave}`).not.toBe('');
    }
  });
});
