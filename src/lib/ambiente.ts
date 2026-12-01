/**
 * Ambiente di build. La produzione va dichiarata in modo esplicito
 * (SITO_PRODUZIONE=1 sul ramo main di Cloudflare Pages): ogni altra build,
 * anteprime comprese, esce con noindex. Così la produzione non può finire
 * noindex per errore e un'anteprima non può finire indicizzata (§5).
 */
export const PRODUZIONE = process.env.SITO_PRODUZIONE === '1';
