import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARCHIVIAZIONI, FORNITORI, PRIVACY_DATA, PRIVACY_VERSIONE, TRATTAMENTI } from '../src/config/privacy';

function fileJs(cartella: string): string[] {
  return readdirSync(cartella, { withFileTypes: true }).flatMap((v) => {
    const p = path.join(cartella, v.name);
    if (v.isDirectory()) return fileJs(p);
    return /\.(js|ts|astro)$/.test(v.name) ? [p] : [];
  });
}

describe('privacy dal codice', () => {
  it('ogni chiave di localStorage usata è dichiarata (errore ccgcs_disp)', () => {
    const dichiarate = new Set(ARCHIVIAZIONI.filter((a) => a.tipo === 'localStorage').map((a) => a.nome));
    const usate = new Set<string>();
    for (const f of [...fileJs('public'), ...fileJs('src')]) {
      for (const m of readFileSync(f, 'utf8').matchAll(/localStorage\.(?:getItem|setItem)\(\s*['"]([^'"]+)['"]/g)) {
        usate.add(m[1]);
      }
    }
    for (const chiave of usate) expect(dichiarate.has(chiave), `localStorage "${chiave}" non dichiarata`).toBe(true);
  });

  it('nessun cookie impostato dal codice senza dichiarazione', () => {
    const cookie = ARCHIVIAZIONI.filter((a) => a.tipo === 'cookie');
    for (const f of [...fileJs('public'), ...fileJs('src'), ...fileJs('functions')]) {
      if (/document\.cookie\s*=|Set-Cookie/i.test(readFileSync(f, 'utf8'))) {
        expect(cookie.length, `${f} imposta un cookie`).toBeGreaterThan(0);
      }
    }
  });

  it('ogni trattamento attivo ha tempo di conservazione o nota', () => {
    for (const x of TRATTAMENTI.filter((t) => t.attivo)) {
      expect(x.conservazioneGiorni !== null || x.nota !== undefined, x.chiave).toBe(true);
    }
  });

  it('ogni fornitore citato è dichiarato', () => {
    const noti = new Set(FORNITORI.map((f) => f.chiave));
    for (const x of TRATTAMENTI) for (const f of x.fornitori) expect(noti.has(f), `${x.chiave} → ${f}`).toBe(true);
  });

  it('versione e data dell’informativa sono valide', () => {
    expect(PRIVACY_VERSIONE).toMatch(/^\d{4}-\d+$/);
    expect(Number.isNaN(new Date(PRIVACY_DATA).getTime())).toBe(false);
  });
});
