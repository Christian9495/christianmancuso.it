import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Ogni voce esiste in src/content/<raccolta>/<lingua>/<chiave>.md.
 * Stessa chiave (nome del file) in tutte le lingue: un test lo verifica.
 * Il campo `indirizzo` nel frontmatter è quello dell'URL nella lingua della voce.
 */
const indirizzo = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'indirizzo: solo minuscole, cifre e trattini');

const articoli = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articoli' }),
  schema: z.object({
    titolo: z.string().max(70),
    descrizione: z.string().min(50).max(160),
    indirizzo,
    data: z.coerce.date(),
    aggiornato: z.coerce.date().optional(),
    categoria: z.enum(['diario-ia', 'personale']),
    tag: z.array(z.string()).default([]),
    bozza: z.boolean().default(false),
  }),
});

const progetti = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/progetti' }),
  schema: z.object({
    titolo: z.string().max(70),
    descrizione: z.string().min(50).max(160),
    indirizzo,
    anno: z.number().int(),
    ruolo: z.string(),
    tecnologie: z.array(z.string()),
    sito: z.url().optional(),
    /** Un caso studio di un cliente si pubblica solo con il suo consenso scritto. */
    consensoCliente: z.boolean(),
    ordine: z.number().int().default(100),
    bozza: z.boolean().default(false),
  }),
});

/** Podcast: schema pronto per la v2 (audio su Cloudflare R2, feed per Spotify e Apple). */
const podcast = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/podcast' }),
  schema: z.object({
    titolo: z.string().max(70),
    descrizione: z.string().min(50).max(160),
    indirizzo,
    episodio: z.number().int().positive(),
    data: z.coerce.date(),
    audio: z.url(),
    durataSecondi: z.number().int().positive(),
    byte: z.number().int().positive(),
    /** Trascrizione obbligatoria per l'accessibilità (§7); liberatoria per gli ospiti (§6). */
    ospiti: z.array(z.object({ nome: z.string(), liberatoria: z.literal(true) })).default([]),
    bozza: z.boolean().default(true),
  }),
});

/** Copia locale dei post Instagram, scritta da scripts/instagram.mjs. */
const instagram = defineCollection({
  loader: file('./src/data/instagram.json'),
  schema: z.object({
    didascalia: z.string(),
    immagine: z.string(),
    larghezza: z.number().int(),
    altezza: z.number().int(),
    permalink: z.url(),
    data: z.coerce.date(),
  }),
});

/** Pagine singole scritte in Markdown (es. Chi sono, Adesso). */
const pagine = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pagine' }),
  schema: z.object({
    titolo: z.string().max(70),
    descrizione: z.string().min(50).max(160),
    /** Data dell'ultimo aggiornamento, mostrata in pagina (obbligatoria per Adesso). */
    aggiornato: z.coerce.date().optional(),
  }),
});

export const collections = { articoli, progetti, podcast, instagram, pagine };
