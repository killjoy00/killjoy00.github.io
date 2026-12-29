import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import { EVENTS, SOURCES } from './daily-counts.mjs';

const SITE = 'https://eztrivia.gamingforward.planitnow.us';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

function setUp() {
  const db = new DatabaseSync(':memory:');
  db.exec(read('daily-counts.sql'));
  const prepare = sql => ({
    values: [],
    bind(...values) { this.values = values; return this; },
    async run() { db.prepare(sql).run(...this.values); },
    async all() { return { results: db.prepare(sql).all(...this.values) }; },
  });
  const env = { DB: { prepare }, REPORT_KEY: 'secret', ROOT: 'gamingforward.planitnow.us' };
  const send = (body, origin = SITE) => worker.fetch(new Request(SITE + '/daily/count', {
    method: 'POST', headers: { Origin: origin }, body: typeof body === 'string' ? body : JSON.stringify(body) }), env);
  return { env, send, rows: () => db.prepare('SELECT source, event, n FROM counts ORDER BY source, event').all().map(r => ({ ...r })) };
}

test('it adds to a daily total and stores nothing else', async () => {
  const { send, rows } = setUp();
  assert.equal((await send({ event: 'visit', from: 'dles' })).status, 204);
  await send({ event: 'visit', from: 'dles', ip: '1.2.3.4', name: 'x' });
  await send({ event: 'share', from: 'made-up' });
  assert.deepEqual(rows(), [{ source: 'dles', event: 'visit', n: 2 }, { source: 'other', event: 'share', n: 1 }]);
});

test('it refuses anything but the page and the known events', async () => {
  const { send, rows } = setUp();
  assert.equal((await send({ event: 'visit', from: 'dles' }, 'https://example.com')).status, 403);
  assert.equal((await send({ event: 'drop', from: 'dles' })).status, 400);
  assert.equal((await send('nonsense')).status, 400);
  assert.equal((await send('null')).status, 400);
  assert.equal((await send('x'.repeat(500))).status, 413);
  assert.deepEqual(rows(), []);
});

test('the report needs its key and shows the totals', async () => {
  const { env, send } = setUp();
  await send({ event: 'visit', from: 'playlin' });
  const open = query => worker.fetch(new Request(SITE + '/daily/report' + query), env);
  assert.equal((await open('')).status, 404);
  assert.equal((await open('?key=wrong')).status, 404);
  assert.equal((await worker.fetch(new Request(SITE + '/daily/report?key=undefined'), { ...env, REPORT_KEY: undefined })).status, 404);
  const page = await (await open('?key=secret')).text();
  assert.match(page, /<th scope="row">playlin<\/th><td>1<\/td>/);
});

test('the page and the counter know the same names', async () => {
  const page = await (await fetch('https://raw.githubusercontent.com/killjoy00/EZTrivia/main/docs/daily.js')).text();
  const list = page.match(/const SOURCES = \[([^\]]*)\]/)[1].match(/[\w-]+/g);
  assert.deepEqual([...list, 'direct', 'other'], SOURCES);
  const used = [...page.matchAll(/count(?:Once)?\('(\w+)'/g)].map(m => m[1]);
  assert.deepEqual([...new Set(used)].sort(), [...EVENTS].sort());
});
