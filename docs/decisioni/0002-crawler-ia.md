# 0002 · Crawler IA

**Data:** 2026-12-01 · **Stato:** accettata

## Contesto

Il §5 (GEO) chiede una decisione esplicita sui crawler IA. L'obiettivo del sito è farsi conoscere come sviluppatore che lavora con l'IA.

## Scelta

GPTBot, ClaudeBot, Google-Extended e PerplexityBot sono ammessi in produzione (`src/pages/robots.txt.ts`). Pubblichiamo `/llms.txt` con l'indice dei contenuti principali.

## Conseguenze

I contenuti possono essere usati per l'addestramento. Per cambiare idea basta modificare `robots.txt.ts`. Fuori dalla produzione `robots.txt` blocca tutto.
