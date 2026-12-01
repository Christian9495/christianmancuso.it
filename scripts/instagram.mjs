#!/usr/bin/env node
/**
 * Connettore Instagram in ingresso (§15 del framework ATE).
 * Legge gli ultimi post dall'API ufficiale (Instagram API with Instagram Login),
 * scarica le immagini solo da host ammessi, le ricodifica in WebP (via i metadati),
 * scrive src/data/instagram.json. Il sito non chiama mai Instagram dal browser:
 * nessun cookie, nessun banner.
 *
 * Uso:  IG_TOKEN=... node scripts/instagram.mjs
 *       IG_TOKEN=... node scripts/instagram.mjs --rinnova   (stampa un token rinnovato)
 *
 * Se il servizio non risponde, il file esistente resta com'è: la pagina funziona.
 */
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const API = 'https://graph.instagram.com';
const QUANTI = 12;
const LARGHEZZA = 640;
const CARTELLA = path.resolve('public/media/instagram');
const DATI = path.resolve('src/data/instagram.json');
const HOST_AMMESSI = [/\.cdninstagram\.com$/, /\.fbcdn\.net$/];

const token = process.env.IG_TOKEN;
if (!token) {
  console.log('IG_TOKEN assente: connettore Instagram saltato.');
  process.exit(0);
}

async function chiama(percorso, parametri) {
  const indirizzo = new URL(percorso, API);
  for (const [k, v] of Object.entries(parametri)) indirizzo.searchParams.set(k, v);
  const risposta = await fetch(indirizzo, { signal: AbortSignal.timeout(8000) });
  if (!risposta.ok) throw new Error(`Instagram ${percorso}: HTTP ${risposta.status}`);
  return risposta.json();
}

async function rinnova() {
  const dati = await chiama('/refresh_access_token', { grant_type: 'ig_refresh_token', access_token: token });
  // Solo su stdout, per il passo successivo del workflow che aggiorna il secret.
  process.stdout.write(dati.access_token);
}

function ammesso(indirizzo) {
  const { protocol, hostname } = new URL(indirizzo);
  return protocol === 'https:' && HOST_AMMESSI.some((re) => re.test(hostname));
}

async function scarica(post) {
  const sorgente = post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url;
  if (!sorgente || !ammesso(sorgente)) return null;
  const risposta = await fetch(sorgente, { signal: AbortSignal.timeout(10000) });
  if (!risposta.ok) return null;
  const nome = `${post.id}.webp`;
  const { info } = await sharp(Buffer.from(await risposta.arrayBuffer()))
    .rotate()
    .resize({ width: LARGHEZZA, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(CARTELLA, nome));
  return { nome, larghezza: info.width, altezza: info.height };
}

async function aggiorna() {
  const { data = [] } = await chiama('/me/media', {
    fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp',
    limit: String(QUANTI),
    access_token: token,
  });

  await mkdir(CARTELLA, { recursive: true });
  const voci = [];
  for (const post of data) {
    const immagine = await scarica(post);
    if (!immagine) continue;
    voci.push({
      id: post.id,
      didascalia: (post.caption ?? '').slice(0, 2000),
      immagine: `/media/instagram/${immagine.nome}`,
      larghezza: immagine.larghezza,
      altezza: immagine.altezza,
      permalink: post.permalink,
      data: post.timestamp,
    });
  }

  // Rimuove le immagini dei post non più tra gli ultimi.
  const tenuti = new Set(voci.map((v) => path.basename(v.immagine)));
  if (existsSync(CARTELLA)) {
    for (const file of await readdir(CARTELLA)) {
      if (file.endsWith('.webp') && !tenuti.has(file)) await rm(path.join(CARTELLA, file));
    }
  }

  await writeFile(DATI, JSON.stringify(voci, null, 2) + '\n');
  console.log(`Instagram: ${voci.length} post copiati.`);
}

try {
  if (process.argv.includes('--rinnova')) await rinnova();
  else await aggiorna();
} catch (errore) {
  console.error(`Connettore Instagram fallito, dati precedenti mantenuti: ${errore.message}`);
  process.exit(process.argv.includes('--rinnova') ? 1 : 0);
}
