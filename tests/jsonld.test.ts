import { describe, expect, it } from 'vitest';
import { grafo, nodoArticolo, nodoBriciole, nodoPersona } from '../src/lib/jsonld';

describe('JSON-LD', () => {
  it('non permette di chiudere il tag script', () => {
    const json = grafo([{ '@type': 'Thing', name: '</script><script>alert(1)</script>' }]);
    expect(json).not.toContain('</script>');
    expect(JSON.parse(json)['@graph'][0].name).toBe('</script><script>alert(1)</script>');
  });

  it('scarta i nodi nulli', () => {
    expect(JSON.parse(grafo([null, nodoPersona('it')]))['@graph']).toHaveLength(1);
  });

  it('le briciole servono solo con almeno due livelli', () => {
    expect(nodoBriciole([{ nome: 'Home', percorso: '/' }])).toBeNull();
    const nodo = nodoBriciole([
      { nome: 'Home', percorso: '/' },
      { nome: 'Diario', percorso: '/diario/' },
    ]);
    expect(nodo?.itemListElement).toHaveLength(2);
  });

  it('articolo con date ISO e URL assoluto', () => {
    const nodo = nodoArticolo({
      titolo: 'Titolo',
      descrizione: 'Descrizione',
      percorso: '/diario/titolo/',
      data: new Date('2026-12-01T10:00:00Z'),
      lingua: 'it',
    });
    expect(nodo.datePublished).toBe('2026-12-01T10:00:00.000Z');
    expect(nodo.dateModified).toBe(nodo.datePublished);
    expect(String(nodo.url)).toMatch(/^https:\/\/.+\/diario\/titolo\/$/);
  });
});
