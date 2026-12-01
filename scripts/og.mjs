#!/usr/bin/env node
/**
 * Genera l'immagine social predefinita (1200x630 PNG) dai dati del sito.
 * Uso: node scripts/og.mjs ["Nome"] ["Ruolo"] ["Sottotitolo"]
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const [marchio = 'Christian Mancuso', autore = 'Consulente informatico e sviluppatore', sotto = 'Sviluppo web con l’IA · AI-powered web development'] =
  process.argv.slice(2);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111318"/>
  <rect x="0" y="0" width="16" height="630" fill="#a3a3ff"/>
  <circle cx="1040" cy="120" r="220" fill="#3535c8" opacity="0.35"/>
  <circle cx="1120" cy="520" r="140" fill="#ff9f8a" opacity="0.22"/>
  <text x="90" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="88" font-weight="800" fill="#e9e9e4">${esc(marchio)}</text>
  <text x="90" y="380" font-family="Segoe UI, Arial, sans-serif" font-size="44" fill="#a9adb8">${esc(autore)}</text>
  <text x="90" y="520" font-family="Segoe UI, Arial, sans-serif" font-size="32" fill="#a3a3ff">${esc(sotto)}</text>
</svg>`;

await mkdir('public/og', { recursive: true });
await sharp(Buffer.from(svg)).png().toFile('public/og/predefinita.png');
console.log('public/og/predefinita.png creata');
