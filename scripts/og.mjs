#!/usr/bin/env node
/**
 * Genera l'immagine social predefinita (1200x630 PNG) dai dati del sito.
 * Uso: node scripts/og.mjs ["Nome"] ["Ruolo"] ["Sottotitolo"]
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const [marchio = 'Christian Mancuso', autore = 'Consulente informatico e sviluppatore', sotto = 'Portfolio · Diario · Social — christianmancuso.it'] =
  process.argv.slice(2);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0c0c10"/>
  <!-- Telaio: stesso disegno di src/components/Trama.astro -->
  <rect x="760" y="40" width="400" height="44" fill="#2c2b34"/><rect x="760" y="102" width="400" height="44" fill="#2c2b34"/><rect x="760" y="164" width="400" height="44" fill="#2c2b34"/><rect x="760" y="226" width="400" height="44" fill="#2c2b34"/><rect x="760" y="288" width="400" height="44" fill="#2c2b34"/><rect x="760" y="350" width="400" height="44" fill="#2c2b34"/><rect x="760" y="412" width="400" height="44" fill="#ff3d1f"/><rect x="760" y="474" width="400" height="44" fill="#2c2b34"/><rect x="760" y="536" width="400" height="44" fill="#2c2b34"/>
  <rect x="770" y="30" width="40" height="570" fill="#f2ede3"/><rect x="828" y="30" width="40" height="570" fill="#f2ede3"/><rect x="886" y="30" width="40" height="570" fill="#f2ede3"/><rect x="944" y="30" width="40" height="570" fill="#f2ede3"/><rect x="1002" y="30" width="40" height="570" fill="#1f3ae0"/><rect x="1060" y="30" width="40" height="570" fill="#f2ede3"/><rect x="1118" y="30" width="40" height="570" fill="#f2ede3"/>
  <rect x="760" y="40" width="58" height="44" fill="#2c2b34"/><rect x="876" y="40" width="58" height="44" fill="#2c2b34"/><rect x="992" y="40" width="58" height="44" fill="#2c2b34"/><rect x="1108" y="40" width="58" height="44" fill="#2c2b34"/><rect x="818" y="102" width="58" height="44" fill="#2c2b34"/><rect x="934" y="102" width="58" height="44" fill="#2c2b34"/><rect x="1050" y="102" width="58" height="44" fill="#2c2b34"/><rect x="760" y="164" width="58" height="44" fill="#2c2b34"/><rect x="876" y="164" width="58" height="44" fill="#2c2b34"/><rect x="992" y="164" width="58" height="44" fill="#2c2b34"/><rect x="1108" y="164" width="58" height="44" fill="#2c2b34"/><rect x="818" y="226" width="58" height="44" fill="#2c2b34"/><rect x="934" y="226" width="58" height="44" fill="#2c2b34"/><rect x="1050" y="226" width="58" height="44" fill="#2c2b34"/><rect x="760" y="288" width="58" height="44" fill="#2c2b34"/><rect x="876" y="288" width="58" height="44" fill="#2c2b34"/><rect x="992" y="288" width="58" height="44" fill="#2c2b34"/><rect x="1108" y="288" width="58" height="44" fill="#2c2b34"/><rect x="818" y="350" width="58" height="44" fill="#2c2b34"/><rect x="934" y="350" width="58" height="44" fill="#2c2b34"/><rect x="1050" y="350" width="58" height="44" fill="#2c2b34"/><rect x="760" y="412" width="58" height="44" fill="#ff3d1f"/><rect x="876" y="412" width="58" height="44" fill="#ff3d1f"/><rect x="992" y="412" width="58" height="44" fill="#ff3d1f"/><rect x="1108" y="412" width="58" height="44" fill="#ff3d1f"/><rect x="818" y="474" width="58" height="44" fill="#2c2b34"/><rect x="934" y="474" width="58" height="44" fill="#2c2b34"/><rect x="1050" y="474" width="58" height="44" fill="#2c2b34"/><rect x="760" y="536" width="58" height="44" fill="#2c2b34"/><rect x="876" y="536" width="58" height="44" fill="#2c2b34"/><rect x="992" y="536" width="58" height="44" fill="#2c2b34"/><rect x="1108" y="536" width="58" height="44" fill="#2c2b34"/>
  <rect x="80" y="90" width="80" height="6" fill="#ff3d1f"/>
  <text x="80" y="270" font-family="Arial Narrow, Arial, sans-serif" font-size="104" font-weight="800" fill="#f2ede3">${esc(marchio.split(" ")[0].toUpperCase())}</text>
  <text x="80" y="370" font-family="Arial Narrow, Arial, sans-serif" font-size="104" font-weight="800" fill="#f2ede3">${esc(marchio.split(" ").slice(1).join(" ").toUpperCase())}</text>
  <text x="80" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#a8a3ad">${esc(autore)}</text>
  <text x="80" y="540" font-family="Consolas, monospace" font-size="21" fill="#ff7657">${esc(sotto)}</text>
</svg>`;

await mkdir('public/og', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og/predefinita.png');
console.log('public/og/predefinita.png creata');
