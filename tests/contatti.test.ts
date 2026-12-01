import { describe, expect, it } from 'vitest';
import { CAMPO_TRAPPOLA, LIMITI, origineAmmessa, validaContatto } from '../src/lib/contatti';

const valido = { nome: 'Mario Rossi', email: 'mario@esempio.it', messaggio: 'Vorrei un preventivo per un sito.', lingua: 'it' };

describe('modulo contatti', () => {
  it('accetta un messaggio valido', () => {
    const esito = validaContatto(valido);
    expect(esito.ok).toBe(true);
  });

  it('riconosce i bot dal campo trappola', () => {
    expect(validaContatto({ ...valido, [CAMPO_TRAPPOLA]: 'http://spam' })).toEqual({ ok: false, motivo: 'trappola' });
  });

  it.each([
    ['nome troppo corto', { ...valido, nome: 'M' }],
    ['email non valida', { ...valido, email: 'mario@' }],
    ['messaggio troppo corto', { ...valido, messaggio: 'ciao' }],
    ['campi non testuali', { ...valido, email: 42 }],
  ])('rifiuta: %s', (_, campi) => {
    expect(validaContatto(campi)).toEqual({ ok: false, motivo: 'campi' });
  });

  it('taglia alla lunghezza massima e normalizza la lingua', () => {
    const esito = validaContatto({ ...valido, messaggio: 'x'.repeat(10_000), lingua: 'fr' });
    expect(esito.ok && esito.dati.messaggio.length).toBe(LIMITI.messaggio);
    expect(esito.ok && esito.dati.lingua).toBe('it');
  });

  it('ammette solo POST dallo stesso host', () => {
    expect(origineAmmessa('https://www.example.com', 'https://www.example.com/api/contatti')).toBe(true);
    expect(origineAmmessa('https://attacco.example', 'https://www.example.com/api/contatti')).toBe(false);
    expect(origineAmmessa(null, 'https://www.example.com/api/contatti')).toBe(false);
    expect(origineAmmessa('non-un-url', 'https://www.example.com/api/contatti')).toBe(false);
  });
});
