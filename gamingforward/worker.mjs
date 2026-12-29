import { counts } from './daily-counts.mjs';

// The browser Daily is served straight from the EZ Trivia repository's docs/, where its tests compare every day's
// questions with the apps. Nothing about the visitor is passed on. Shared scores link to /daily, so if the site
// moves to a new domain, keep the old address forwarding here.
const DAILY = 'https://killjoy00.github.io/EZTrivia';
const DAILY_FILES = /^\/(daily|daily\/(\d{4}-\d\d-\d\d\.json|flags\/[\w-]+\.png)|daily\.(css|js)|style\.css|icon-180\.png|daily-preview\.png)$/;
async function daily(path, method) {
  if (method !== 'GET' && method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  const found = await fetch(DAILY + (path === '/daily' ? '/daily.html' : path), {
    cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 300, '404': 60, '500-599': 0 } }
  });
  const headers = { 'Cache-Control': found.ok ? 'public, max-age=300' : 'no-store', 'X-Content-Type-Options': 'nosniff' };
  const type = found.headers.get('Content-Type');
  if (type) headers['Content-Type'] = type;
  return new Response(method === 'HEAD' ? null : found.body, { status: found.status, headers });
}

// One Worker serves every hostname: <slug>.<ROOT>/ shows that game's pages, anything else shows the hub.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const sub = url.hostname.endsWith(`.${env.ROOT}`) ? url.hostname.slice(0, -env.ROOT.length - 1) : '';
    if (url.protocol === 'http:' && url.hostname.endsWith(env.ROOT)) {
      url.protocol = 'https:';
      return Response.redirect(url, 301);
    }
    // Game pages have one address each: their own subdomain.
    const direct = url.pathname.match(/^\/g\/([a-z]+)(\/.*)?$/);
    if (direct) return Response.redirect(`https://${direct[1]}.${env.ROOT}${direct[2] || '/'}`, 301);
    if (sub === 'eztrivia') {
      if (/^\/daily\/(count|report)$/.test(url.pathname)) return counts(request, env);
      if (DAILY_FILES.test(url.pathname)) return daily(url.pathname, request.method);
      if (/^\/daily(\/|\.html)$/.test(url.pathname)) {
        url.pathname = '/daily';
        return Response.redirect(url, 301);
      }
    }
    if (sub && !/^\/(assets|files)\/|^\/robots\.txt$/.test(url.pathname)) {
      url.pathname = `/g/${sub}${url.pathname}`;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
