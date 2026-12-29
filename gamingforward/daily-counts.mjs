/*
 * Counts for the EZ Trivia browser Daily, in a D1 database (daily-counts.sql).
 *
 * The page sends an event name and a source name. This adds one to a daily
 * total and keeps nothing else: no address, no browser details, no cookie and
 * no identifier, so nobody can be followed or picked out.
 */
export const EVENTS = ['visit', 'start', 'finish', 'share', 'appstore', 'playstore', 'return3'];
export const SOURCES = ['share', 'dles', 'dlelist', '0x9', 'mydailydle', 'dlesgames', 'dlegames', 'dledirectory',
  'dailydles', 'playlin', 'packone', 'dles-discord', 'playmygame', 'football', 'direct', 'other'];
const TITLES = { visit: 'Visits', start: 'Starts', finish: 'Finishes', share: 'Shares', appstore: 'App Store taps',
  playstore: 'Google Play taps', return3: 'Back on 3+ days' };

const reply = (status, body = null, headers = {}) =>
  new Response(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

async function add(request, env) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403);
  const text = await request.text();
  if (text.length > 200) return reply(413);
  let sent;
  try { sent = JSON.parse(text); } catch { return reply(400); }
  if (!sent || !EVENTS.includes(sent.event)) return reply(400);
  const source = SOURCES.includes(sent.from) ? sent.from : 'other';
  await env.DB.prepare(
    `INSERT INTO counts (day, source, event, n) VALUES (?1, ?2, ?3, 1)
     ON CONFLICT (day, source, event) DO UPDATE SET n = n + 1`,
  ).bind(new Date().toISOString().slice(0, 10), source, sent.event).run();
  return reply(204);
}

function table(caption, name, rows) {
  const total = {};
  for (const row of rows) (total[row.name] ||= {})[row.event] = row.n;
  const cells = Object.entries(total).map(([key, counts]) =>
    `<tr><th scope="row">${key}</th>${EVENTS.map(event => `<td>${counts[event] || 0}</td>`).join('')}</tr>`).join('');
  return `<h2>${caption}</h2><table><tr><th>${name}</th>${EVENTS.map(event => `<th>${TITLES[event]}</th>`).join('')}</tr>` +
    `${cells || `<tr><td colspan="${EVENTS.length + 1}">Nothing yet</td></tr>`}</table>`;
}

async function report(env) {
  const since = new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10);
  const query = (sql, ...values) => env.DB.prepare(sql).bind(...values).all().then(found => found.results);
  const [bySource, recent, byDay] = await Promise.all([
    query('SELECT source AS name, event, SUM(n) AS n FROM counts GROUP BY source, event ORDER BY source'),
    query('SELECT source AS name, event, SUM(n) AS n FROM counts WHERE day >= ?1 GROUP BY source, event ORDER BY source', since),
    query('SELECT day AS name, event, SUM(n) AS n FROM counts WHERE day >= ?1 GROUP BY day, event ORDER BY day DESC', since),
  ]);
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><title>EZ Trivia Daily visits</title>
<style>:root{color-scheme:light dark}body{font:16px system-ui;margin:1.5rem}table{border-collapse:collapse;display:block;overflow-x:auto}
th,td{padding:.35rem .7rem;border-bottom:1px solid #8884;text-align:right}th:first-child{text-align:left}</style>
<h1>EZ Trivia Daily visits</h1><p>Visits, starts and finishes count once per browser per day. Days are UTC.</p>
${table('Last 30 days, by source', 'Source', recent)}${table('All time, by source', 'Source', bySource)}${table('Last 30 days, by day', 'Day', byDay)}`;
  return reply(200, html, { 'Content-Type': 'text/html; charset=utf-8' });
}

/** /daily/count takes the page's events. /daily/report shows the totals to whoever has the key. */
export async function counts(request, env) {
  const { pathname, searchParams } = new URL(request.url);
  if (pathname === '/daily/count' && request.method === 'POST') return add(request, env);
  if (pathname === '/daily/report' && request.method === 'GET' && env.REPORT_KEY && searchParams.get('key') === env.REPORT_KEY) {
    return report(env);
  }
  return reply(404);
}
