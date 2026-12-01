#!/usr/bin/env node
/**
 * Controlli "sicuro per costruzione" (principio 2): la CI fallisce se nel
 * codice compaiono schemi vietati. Uso: node scripts/controlli.mjs [--dist]
 *   senza argomenti: controlla i sorgenti
 *   --dist:          controlla la build (noindex coerente con l'ambiente)
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const VIETATI = [
  { re: /\sstyle="/, motivo: 'attributo style inline (CSP)' },
  { re: /\son[a-z]+="/, motivo: 'gestore di evento inline (CSP)' },
  { re: /unsafe-inline/, motivo: "'unsafe-inline' nella CSP" },
  { re: /console\.log\(/, motivo: 'console.log dimenticato' },
  { re: /\bdebugger\b/, motivo: 'debugger dimenticato' },
  { re: /set:html=\{(?!jsonld\})/, motivo: 'set:html fuori dal JSON-LD (rischio XSS)' },
];
const ESTENSIONI = new Set(['.astro', '.ts', '.js', '.mjs', '.css', '.md']);
const ESCLUSI = new Set(['node_modules', 'dist', '.astro', '.git']);
// Script da riga di comando: console.log è il loro output.
const PERMESSI = new Set(['scripts/instagram.mjs', 'scripts/controlli.mjs', 'scripts/og.mjs'].map(path.normalize));

async function* file(cartella) {
  for (const voce of await readdir(cartella, { withFileTypes: true })) {
    if (ESCLUSI.has(voce.name)) continue;
    const completo = path.join(cartella, voce.name);
    if (voce.isDirectory()) yield* file(completo);
    else if (ESTENSIONI.has(path.extname(voce.name))) yield completo;
  }
}

let errori = 0;
function segnala(messaggio) {
  console.error(`✗ ${messaggio}`);
  errori++;
}

if (process.argv.includes('--dist')) {
  const produzione = process.env.SITO_PRODUZIONE === '1';
  const home = await readFile('dist/index.html', 'utf8');
  const robots = await readFile('dist/robots.txt', 'utf8');
  const noindex = home.includes('noindex');
  if (produzione && noindex) segnala('build di produzione con noindex nella home');
  if (!produzione && !noindex) segnala('build non di produzione senza noindex');
  if (!produzione && !robots.includes('Disallow: /\n')) segnala('robots.txt non bloccante fuori produzione');
  if (!home.includes('http-equiv="content-security-policy"')) segnala('meta CSP assente nella home');
} else {
  for (const cartella of ['src', 'public', 'functions', 'scripts']) {
    for await (const percorso of file(cartella)) {
      if (PERMESSI.has(path.normalize(percorso))) continue;
      const righe = (await readFile(percorso, 'utf8')).split('\n');
      righe.forEach((riga, i) => {
        for (const { re, motivo } of VIETATI) {
          if (re.test(riga)) segnala(`${percorso}:${i + 1} ${motivo}`);
        }
      });
    }
  }
}

if (errori > 0) {
  console.error(`\n${errori} problemi trovati.`);
  process.exit(1);
}
console.log('✓ Controlli superati.');
