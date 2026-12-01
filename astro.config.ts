import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
import { SITO } from './src/config/sito';
import { righeRedirect } from './src/config/rotte';

// Integrazione minima: scrive dist/_redirects (301 di Cloudflare Pages)
// dalla mappa REDIRECT della tabella delle rotte. Un posto per ogni cosa.
const redirectDaRotte = {
  name: 'redirect-da-rotte',
  hooks: {
    'astro:build:done': async ({ dir }: { dir: URL }) => {
      await writeFile(new URL('_redirects', dir), righeRedirect().join('\n') + '\n');
    },
  },
};

export default defineConfig({
  site: SITO.url,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "media-src 'self' https://media.example.com",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
      ],
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
  markdown: { syntaxHighlight: 'prism' },
  integrations: [redirectDaRotte],
});
