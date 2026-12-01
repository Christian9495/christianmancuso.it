/**
 * Fuori dalla produzione blocca tutto. In produzione i crawler IA sono ammessi
 * per scelta esplicita: vedi docs/decisioni/0002-crawler-ia.md.
 */
import type { APIRoute } from 'astro';
import { SITO } from '../config/sito';
import { PRODUZIONE } from '../lib/ambiente';

export const GET: APIRoute = () => {
  const corpo = PRODUZIONE
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        '# Crawler IA ammessi (ADR 0002)',
        'User-agent: GPTBot',
        'User-agent: ClaudeBot',
        'User-agent: Google-Extended',
        'User-agent: PerplexityBot',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${SITO.url}/sitemap.xml`,
      ]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(corpo.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
