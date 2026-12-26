// Adds new YouTube uploads to videos.json and saves their thumbnails. .github/workflows/sync-gamingforward-videos.yml runs it.
// It only ever adds. Edit videos.json to change a title or the order, move a video to another game, or set "hide": true.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { games, YOUTUBE_ID } from './site.mjs';

const at = p => new URL(p, import.meta.url);
const names = [
  [/princess power/i, 'princesspower'],
  [/orb ?rush/i, 'orbrush'],
  [/deep trouble|under pressure/i, 'deeptrouble'],
  [/star ?\/? ?run\b/i, 'starrun', 'starrunroblox'],
  [/ez ?trivia/i, 'eztrivia', 'eztriviashowdown'],
  [/pop ?legends|popocalypse/i, 'poplegends'],
  [/tic[ /-]?tac[ /-]?toe/i, 'tictactoe'],
  [/gold ?rush/i, 'goldrush']
];

// The title decides, then the description if the title names no game. A video that names no game, or several, stays off the site.
export function gameFor(title, description = '') {
  for (const text of [title, description]) {
    const found = names.filter(([name]) => name.test(text));
    if (found.length > 1) return null;
    if (found.length) {
      const [, phone, roblox] = found[0];
      const store = /apps\.apple\.com|play\.google\.com|app store|google play/i.test(description);
      return roblox && (/roblox|showdown/i.test(title) || (!store && /roblox/i.test(description))) ? roblox : phone;
    }
  }
  return null;
}

// "Same Ship, 4 Minutes Later | Star/Run  #roblox" becomes "Same Ship, 4 Minutes Later".
export function clean(title) {
  const parts = title.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]+/gu, '|')
    .split('|').map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const known = new Set(['roblox', 'on roblox', 'star/run', 'star run', 'ez trivia', 'under pressure', 'deep trouble', 'ultimate tic tac toe', ...games.map(g => g.name.toLowerCase())]);
  return parts.filter(p => !known.has(p.toLowerCase())).join(' | ') || parts[0] || 'Video';
}

const decode = s => s.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (all, e) => e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[e.toLowerCase()] ?? all);
export function parse(xml) {
  if (!xml.includes(`<yt:channelId>${YOUTUBE_ID}</yt:channelId>`)) throw new Error('This is not the Gaming Forward feed');
  return xml.split('<entry>').slice(1).map(e => {
    const get = r => decode(e.match(r)?.[1] ?? '');
    return { id: get(/<yt:videoId>([\w-]{11})<\/yt:videoId>/), title: get(/<title>([^<]*)<\/title>/), description: get(/<media:description>([^<]*)<\/media:description>/), short: /<link rel="alternate" href="https:\/\/www\.youtube\.com\/shorts\//.test(e) };
  }).filter(v => v.id && v.title);
}

// YouTube's feed fails now and then, so try for about a minute and a half before giving up.
async function get(url, tries = 5) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (r.ok) return r;
      if (tries === 1) return null;
      throw new Error(`HTTP ${r.status}`);
    } catch (e) {
      if (i >= tries) { if (tries === 1) return null; throw new Error(`${url}: ${e.message}`); }
      await new Promise(done => setTimeout(done, i * 8000));
    }
  }
}
async function thumbnail({ id, short }) {
  for (const name of [...(short ? ['oar2'] : []), 'maxresdefault', 'sddefault', 'hqdefault']) {
    const r = await get(`https://i.ytimg.com/vi_webp/${id}/${name}.webp`, 1);
    const b = r && Buffer.from(await r.arrayBuffer());
    // build.mjs reads the size from a lossy WebP header. A 120 pixel picture is YouTube's "no thumbnail" image.
    if (b && b.toString('latin1', 8, 16) === 'WEBPVP8 ' && (b.readUInt16LE(26) & 0x3fff) > 200) return b;
  }
  throw new Error(`No thumbnail for ${id}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const list = JSON.parse(readFileSync(at('videos.json'), 'utf8')), have = new Set(list.map(v => v.id)), added = [];
  for (const v of parse(await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_ID}`)).text())) {
    if (have.has(v.id)) continue;
    const game = gameFor(v.title, v.description);
    if (!game) { console.log(`::warning::Not added, because it doesn't name one game: ${v.title.replace(/[\r\n]/g, ' ')}`); continue; }
    writeFileSync(at(`public/assets/v/${v.id}.webp`), await thumbnail(v));
    added.push({ id: v.id, game, title: clean(v.title), ...(v.short && { short: true }) });
    console.log(`Added to ${game}: ${clean(v.title)}`);
  }
  if (added.length) writeFileSync(at('videos.json'), `[\n${[...added, ...list].map(v => `  ${JSON.stringify(v)}`).join(',\n')}\n]\n`);
  else console.log('No new videos');
}
