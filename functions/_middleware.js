import { hasValidSession, safeReturnPath } from './_lib/auth.js';
import { htmlResponse, loginPage } from './_lib/login-page.js';
import { trainers } from './_lib/trainers.mjs';

const AUTH_PATHS = new Set(['/student-access', '/student-access/logout', '/api/auth/status']);

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  if (AUTH_PATHS.has(url.pathname)) return context.next();
  if (env?.AUTH_ENABLED === 'false') return context.next();
  const trainerRoute = /^\/go\/(writing|conversation)\/?$/u.exec(url.pathname);
  if (trainerRoute && !trainers[trainerRoute[1]].destination && (request.method === 'GET' || request.method === 'HEAD')) {
    return context.next();
  }
  if (await hasValidSession(request, env)) {
    const response = await context.next();
    const secured = new Response(response.body, response);
    // Keep same-origin form provenance for logout without leaking it externally.
    if (secured.headers.get('Content-Type')?.includes('text/html')) secured.headers.set('Referrer-Policy', 'same-origin');
    return secured;
  }
  if (url.pathname.startsWith('/api/')) {
    return Response.json({ error: 'authentication_required' }, { status: 401, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex, nofollow' } });
  }
  return htmlResponse(loginPage(safeReturnPath(`${url.pathname}${url.search}`, url.origin)), 401);
}
