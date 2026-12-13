import { htmlResponse } from '../_lib/login-page.js';
import { trainerNotice, trainers } from '../_lib/trainers.mjs';

const DESTINATIONS = Object.freeze({
  flashcards: 'https://karloss-1.github.io/Mexican-Spanish/',
  conjugation: 'https://karloss-1.github.io/Conjuflow/'
});

export function onRequest({ request, params }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  const { resource } = params;
  const trainer = Object.hasOwn(trainers, resource) ? trainers[resource] : null;
  if (trainer && !trainer.destination) {
    return htmlResponse(request.method === 'HEAD' ? null : `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>AI ${trainer.name} · Spanish Practice Center</title><link rel="stylesheet" href="/assets/styles.css"><link rel="stylesheet" href="/assets/auth.css"></head>
<body class="auth-page"><header><div class="header-inner"><a class="brand" href="/"><strong>Spanish Practice Center</strong><span>by Azael</span></a></div></header>
<main class="auth-main"><section class="auth-card" aria-labelledby="trainer-title"><h1 id="trainer-title">AI ${trainer.name}</h1><p>${trainerNotice}</p><a class="auth-back" href="/#tools-title">← Back to practice tools</a></section></main></body></html>`);
  }
  const destination = trainer?.destination ?? (Object.hasOwn(DESTINATIONS, resource) ? DESTINATIONS[resource] : null);
  if (!destination) return new Response('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  return new Response(null, { status: 302, headers: { Location: destination, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' } });
}
