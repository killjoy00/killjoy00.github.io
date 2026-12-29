// Writes dist/ and wrangler.json from site.mjs. No dependencies.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { ROOT, NAME, EMAIL, YOUTUBE, games, browser } from './site.mjs';
const allVideos = JSON.parse(readFileSync(new URL('videos.json', import.meta.url), 'utf8')).filter(v => !v.hide);

const here = new URL('./', import.meta.url);
const at = p => new URL(p, here);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const home = `https://${ROOT}/`;
const url = g => `https://${g.slug}.${ROOT}/`;
const mobile = games.filter(g => g.ios), roblox = games.filter(g => g.roblox && !g.ios);
const videosFor = g => allVideos.filter(v => v.game === g.slug);
for (const v of allVideos) if (!games.some(g => g.slug === v.game)) throw new Error(`videos.json: no game called ${v.game}`);
const apple = g => `https://apps.apple.com/us/app/id${g.ios}`;
const play = g => `https://play.google.com/store/apps/details?id=${g.android}`;
const rbx = g => g.robloxLink || `https://www.roblox.com/games/${g.roblox}`;
for (const g of games) if (g.robloxLink && !/^https:\/\/(www\.roblox\.com|ro\.blox\.com)\/\S+$/.test(g.robloxLink)) throw new Error(`site.mjs: ${g.name} has a share link that isn’t a Roblox address`);
const mb = p => `${(statSync(at(p)).size / 1e6).toFixed(1)} MB`;

// Lossy WebP keeps its size in bytes 26 to 29, so pages can reserve the right space.
const size = p => { const b = readFileSync(at(`public/assets/${p}`)); return `width="${b.readUInt16LE(26) & 0x3fff}" height="${b.readUInt16LE(28) & 0x3fff}"`; };
const stores = g => [...(g.ios ? [['App Store', apple(g)]] : []), ...(g.android ? [['Google Play', play(g)]] : []), ...(g.roblox ? [['Play on Roblox', rbx(g)]] : [])];
const other = g => games.find(o => o.slug === g.also);

const urls = [];
const page = ({ title, description, canonical, share, icon, extra = '', scripts = [], nav, body, footer, hidden }) => {
  if (!hidden) urls.push(canonical);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${home}assets/share-${share}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${extra}<link rel="icon" href="/assets/icon-${icon}.webp" type="image/webp">
<link rel="stylesheet" href="/assets/home.css">
</head>
<body>
<div class="top"><header><a class="name" href="${home}">${NAME}</a><nav>${nav || `<a href="${home}videos/">Videos</a><a href="${home}press/">Press</a>`}</nav></header></div>
<main>
${body}
</main>
<footer>${footer || `<a href="${home}support/">Support</a><a href="${home}videos/">Videos</a><a href="${home}press/">Press</a><a href="${home}privacy/">Privacy</a><a href="${home}terms/">Terms</a><a href="mailto:${EMAIL}">${EMAIL}</a>`}</footer>
${scripts.map(s => `<script src="/assets/${s}.js"></script>\n`).join('')}</body>
</html>
`;
};

const video = ({ id, title, short }, cls = '') => `<a class="video${cls}" href="https://www.youtube.com/${short ? `shorts/${id}` : `watch?v=${id}`}" data-yt="${id}"><span class="pic"><img src="/assets/v/${id}.webp" ${size(`v/${id}.webp`)} alt="" loading="lazy"></span><span class="cap">${esc(title)}</span></a>`;
// The trailer leads, then any other full videos, then Shorts.
const videos = (g, row = 'shorts') => {
  const list = videosFor(g), full = list.filter(v => !v.short), lead = full.find(v => /trailer/i.test(v.title)) || full[0];
  const rest = [...full.filter(v => v !== lead), ...list.filter(v => v.short)];
  return (lead ? video(lead, ' main') : '') + (rest.length ? `<div class="${row}">${rest.map(v => video(v, v.short ? '' : ' full')).join('')}</div>` : '');
};

const rows = list => `<ul class="list">
${list.map((g, i) => `<li><a href="${url(g)}" tabindex="-1" aria-hidden="true"><img src="/assets/${g.key}-play.webp" width="720" height="480" alt=""${g.ios && i < 2 ? '' : ' loading="lazy"'}></a><div><h2><a href="${url(g)}">${esc(g.name)}</a></h2><p>${esc(g.line)}</p><div class="links">${stores(g).map(([t, h]) => `<a${g.ios ? '' : ' class="button"'} href="${esc(h)}" aria-label="${esc(g.name)}: ${t}">${t}</a>`).join('')}</div></div></li>`).join('\n')}
</ul>`;
const plain = list => `<dl class="plain">\n${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('\n')}\n</dl>`;

const hub = page({
  title: `${NAME}: phone, Roblox and browser games`,
  description: 'Games for iPhone and Android, games on Roblox, and games to play in a browser.',
  canonical: home, share: 'home', icon: 'pop',
  body: `<h1>Games</h1>
<p class="intro">Free to download for iPhone and Android.</p>
${rows(mobile)}
<section class="part"><h2>On Roblox</h2>
<p class="intro">Free to play.</p>
${rows(roblox)}</section>
<section class="part"><h2>In your browser</h2>
${plain(browser.map(([n, h, d]) => [`<a href="${h}">${n}</a>`, esc(d)]))}</section>`
});

const gameNav = g => `<a href="${home}">All games</a>`;
const gameFooter = g => [['Support', '/support/'], ...(videosFor(g).length ? [['Videos', '/#videos']] : []), ['Press kit', '/press/'], ['Privacy', '/privacy/'], ['Terms', '/terms/']].map(([t, h]) => `<a href="${h}">${t}</a>`).join('');
const sub = (g, path, o) => page({ canonical: `${url(g)}${path}`, share: g.key, icon: g.key, nav: gameNav(g), footer: gameFooter(g), ...o });
const back = g => `<p class="intro"><a href="/">${esc(g.name)}</a></p>`;

const gamePage = g => sub(g, '', {
  title: `${g.name.replace(/ on Roblox$/, '')}, ${/^[aeiou]/.test(g.kind) ? 'an' : 'a'} ${g.kind}${/\bgame\b/.test(g.kind) ? '' : ' game'} ${g.ios ? 'for iPhone and Android' : 'on Roblox'}`,
  description: g.line,
  scripts: [g.quiz && 'home', videosFor(g).length && 'video'].filter(Boolean),
  extra: g.ios ? `<meta name="apple-itunes-app" content="app-id=${g.ios}">\n` : '',
  body: `<div class="about"><h1>${esc(g.name)}</h1>${g.body.map(p => `<p>${esc(p)}</p>`).join('')}${g.also ? `<p>There’s also ${g.ios ? 'a Roblox version' : 'a phone version'}: <a href="${url(other(g))}">${esc(other(g).name)}</a>.</p>` : ''}</div>
<p class="get">${[...(g.daily ? [['Play today’s ten', '/daily']] : []), ...stores(g)].map(([t, h]) => `<a href="${esc(h)}">${t}</a>`).join('')}</p>
<div class="${g.ios ? 'shots' : 'wide'}">${g.shots.map((alt, i) => `<img src="/assets/${g.key}-${i + 1}.webp" ${size(`${g.key}-${i + 1}.webp`)} alt="${esc(alt)}">`).join('')}</div>
${g.quiz ? '<section class="part"><h2>Try five questions</h2><div class="quiz" id="quiz"><noscript><p>The quiz needs JavaScript.</p></noscript></div></section>' : ''}
${videosFor(g).length ? `<section class="part" id="videos"><h2>Videos</h2>${videos(g)}</section>` : ''}`
});

const supportPage = g => sub(g, 'support/', {
  title: `${g.name} support`, description: `Help with ${g.name}, and how to report a problem.`,
  body: `<div class="text"><h1>Support</h1>
${back(g)}
<p>Email <a href="mailto:${EMAIL}?subject=${encodeURIComponent(g.name)}">${EMAIL}</a>. Tell us what happened and which ${g.ios ? 'phone or tablet' : 'device'} you were using.</p>
${g.ios ? readFileSync(at(`support/${g.key}.html`), 'utf8') : `<h2>Accounts and purchases</h2><p>Roblox handles accounts, Robux and refunds, so contact <a href="https://www.roblox.com/support">Roblox support</a> about those.</p>`}</div>`
});

// Press kits
const kitText = g => `${g.name}

SHORT DESCRIPTION
${g.line}

DESCRIPTION
${g.body.join('\n\n')}

FACTS
Developer: ${NAME}${g.ios ? ' (listed on the app stores as Ryan Mindell)' : ' (GamingForwardLLC on Roblox)'}
${Object.entries(g.facts).map(([k, v]) => `${k}: ${v}`).join('\n')}

LINKS
Website: ${url(g)}
${stores(g).map(([t, h]) => `${t}: ${h}`).join('\n')}
${videosFor(g).map(v => `Video, ${v.title}: https://youtu.be/${v.id}\n`).join('')}Support: ${url(g)}support/
Press contact: ${EMAIL}
`;
// A zip with no compression, since the pictures are already compressed.
function zip(entries) {
  const parts = [], central = []; let offset = 0;
  for (const [name, data] of entries) {
    const n = Buffer.from(name), h = Buffer.alloc(26);
    h.writeUInt16LE(20, 0); h.writeUInt16LE(0x800, 2); h.writeUInt16LE(0x21, 8); // fixed date, so builds repeat exactly
    h.writeUInt32LE(crc32(data), 10); h.writeUInt32LE(data.length, 14); h.writeUInt32LE(data.length, 18); h.writeUInt16LE(n.length, 22);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), h, n, data);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
    central.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), h, tail, n);
    offset += 30 + n.length + data.length;
  }
  const dir = Buffer.concat(central), end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1'); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, dir, end]);
}

const pressPage = g => {
  const kit = `/files/${g.slug}-press-kit.zip`;
  return sub(g, 'press/', {
    title: `${g.name} press kit`, description: `Descriptions, facts, pictures${videosFor(g).length ? ', videos' : ''} and the icon for ${g.name}.`,
    scripts: videosFor(g).length ? ['video'] : [],
    body: `<h1>Press kit</h1>
${back(g)}
<p class="get"><a href="${kit}" download>Download everything (${mb(`dist${kit}`)})</a>${g.readyKit ? '<a href="/files/tictactoe-press-sheet.pdf">Press sheet (PDF)</a>' : ''}</p>
<section class="part text"><h2>Short description</h2><p>${esc(g.line)}</p>
<h2>Description</h2>${g.body.map(p => `<p>${esc(p)}</p>`).join('')}</section>
<section class="part"><h2>Facts</h2>
${plain([['Developer', `${NAME}${g.ios ? ', listed on the app stores as Ryan Mindell' : ', GamingForwardLLC on Roblox'}`], ...Object.entries(g.facts).map(([k, v]) => [k, esc(v)]), ['Download', stores(g).map(([t, h]) => `<a href="${esc(h)}">${t}</a>`).join(', ').replace('Play on Roblox', 'Roblox')], ['Press contact', `<a href="mailto:${EMAIL}">${EMAIL}</a>`]])}</section>
${videosFor(g).length ? `<section class="part"><h2>Videos</h2>${g.readyKit ? '<p class="note"><a href="/files/tictactoe-trailer.mp4" download>Download the trailer (MP4)</a></p>' : ''}${videos(g)}</section>` : ''}
<section class="part"><h2>Pictures</h2><p class="note">Select one to open it at full size.</p>
<div class="files${g.ios ? '' : ' two'}">${g.files.map(([f, t]) => `<a href="/files/${g.key}/${f}.jpg"><img src="/assets/p/${g.key}-${f}.webp" ${size(`p/${g.key}-${f}.webp`)} alt="" loading="lazy"><span>${esc(t)}</span></a>`).join('')}</div></section>
<section class="part"><h2>Icon</h2><p><a href="/files/${g.key}/icon.png"><img class="icon" src="/files/${g.key}/icon.png" width="128" height="128" alt="${esc(g.name)} icon" loading="lazy" style="margin-top:16px"></a></p></section>`
  });
};

// Policies
const policy = n => readFileSync(at(`policies/${n}.html`), 'utf8');
const legal = (g, path, title, body) => sub(g, path, { title: `${g.name}: ${title.toLowerCase()}`, description: `${title} for ${g.name}.`, body: `<div class="text"><h1>${title}</h1>\n${back(g)}\n${body}</div>` });
const robloxPolicy = 'https://www.roblox.com/info/privacy', robloxTerms = 'https://www.roblox.com/info/terms';
const privacyPage = g => legal(g, 'privacy/', 'Privacy policy', g.ios ? policy(`${g.key}-privacy`)
  : `<p>${esc(g.name)} runs on Roblox. Roblox handles your account, chat and purchases under the <a href="${robloxPolicy}">Roblox privacy policy</a>.</p><p>For questions about the game, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`);
const termsPage = g => legal(g, 'terms/', 'Terms', g.terms ? policy(`${g.key}-terms`)
  : g.ios ? `<p>${esc(g.name)} doesn’t have separate terms. The terms of the store you downloaded it from apply.</p><ul><li><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s standard license agreement</a>, for iPhone and iPad</li><li><a href="https://play.google.com/about/play-terms/">Google Play terms of service</a>, for Android</li></ul>`
  : `<p>${esc(g.name)} runs on Roblox, so the <a href="${robloxTerms}">Roblox terms of use</a> apply.</p>`);

const hubPage = (path, title, description, body, scripts) => page({ title: `${title}: ${NAME}`, description, canonical: `${home}${path}`, share: 'home', icon: 'pop', body: `<h1>${title}</h1>\n${body}`, scripts });
const perGame = (path, list = games) => plain(list.map(g => [esc(g.name), `<a href="${url(g)}${path}/" aria-label="${esc(g.name)}">${{ support: 'Support', privacy: 'Privacy policy', terms: 'Terms', press: 'Press kit' }[path]}</a>`]));

rmSync(at('dist'), { recursive: true, force: true });
mkdirSync(at('dist'));
cpSync(at('public'), at('dist'), { recursive: true });
const put = (p, s) => { mkdirSync(new URL('./', at(`dist/${p}`)), { recursive: true }); writeFileSync(at(`dist/${p}`), s); };

for (const g of games) {
  const out = `files/${g.slug}-press-kit.zip`;
  if (g.readyKit) {
    // Ultimate Tic/Tac/Toe already has a finished kit in this repository.
    const from = '../Ultttt/press/';
    cpSync(at(`${from}ultimate-tic-tac-toe-press-kit.zip`), at(`dist/${out}`));
    cpSync(at(`${from}ultimate-tic-tac-toe-press-sheet.pdf`), at('dist/files/tictactoe-press-sheet.pdf'));
    cpSync(at(`${from}media/gameplay-trailer.mp4`), at('dist/files/tictactoe-trailer.mp4'));
  } else {
    const dir = `${g.slug}-press-kit/`;
    put(out, zip([[`${dir}description-and-facts.txt`, Buffer.from(kitText(g))], ...readdirSync(at(`public/files/${g.key}`)).sort().map(f => [dir + f, readFileSync(at(`public/files/${g.key}/${f}`))])]));
  }
}

put('index.html', hub);
put('videos/index.html', hubPage('videos/', 'Videos', 'Trailers and clips from Gaming Forward games.', games.filter(g => videosFor(g).length).map(g => `<section class="part reel"><h2><a href="${url(g)}">${esc(g.name)}</a></h2>${videos(g, 'thumbs')}</section>`).join('\n') + `
<p class="note" style="margin-top:40px"><a href="${YOUTUBE}">Gaming Forward on YouTube</a></p>`, ['video']));
put('support/index.html', hubPage('support/', 'Support', 'Help with Gaming Forward games.', `<p class="intro">Pick a game for common questions, or email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
${perGame('support')}`));
put('press/index.html', hubPage('press/', 'Press', 'Press kits for every Gaming Forward game.', `<p class="intro">Each kit has descriptions, facts, pictures and the icon. For anything else, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
${perGame('press')}
<p class="note" style="margin-top:20px"><a href="/videos/">All the trailers and clips</a></p>`));
put('privacy/index.html', hubPage('privacy/', 'Privacy', 'Privacy policies for Gaming Forward games and this website.', `${perGame('privacy')}
<section class="part text"><h2>This website</h2><p>This website has no accounts, ads or tracking. The one thing it counts is the EZ Trivia Daily: how many times it was opened, played and shared each day, with nothing about who did it. The <a href="https://eztrivia.${ROOT}/privacy/">EZ Trivia policy</a> has the details. Cloudflare hosts the site and processes ordinary request information, such as your IP address, to deliver the pages. Videos come from YouTube and only load when you press play.</p><p>Questions: <a href="mailto:${EMAIL}">${EMAIL}</a></p></section>`));
put('terms/index.html', hubPage('terms/', 'Terms', 'Terms for Gaming Forward games.', perGame('terms')));
for (const g of games) {
  put(`g/${g.slug}/index.html`, gamePage(g));
  if (g.daily) urls.push(`${url(g)}daily`);
  put(`g/${g.slug}/support/index.html`, supportPage(g));
  put(`g/${g.slug}/press/index.html`, pressPage(g));
  put(`g/${g.slug}/privacy/index.html`, privacyPage(g));
  put(`g/${g.slug}/terms/index.html`, termsPage(g));
  if (g.choices) put(`g/${g.slug}/privacy-choices/index.html`, legal(g, 'privacy-choices/', 'Privacy choices', policy(`${g.key}-privacy-choices`)));
}
put('404.html', page({ hidden: true, title: `Page not found: ${NAME}`, description: 'Page not found.', canonical: home, share: 'home', icon: 'pop', body: `<h1>Page not found</h1><p class="intro"><a href="${home}">See all the games</a></p>` }));
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${home}sitemap.xml\n`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);

writeFileSync(at('wrangler.json'), JSON.stringify({
  name: 'gamingforward', main: 'worker.mjs', compatibility_date: '2026-12-01', workers_dev: false, preview_urls: false,
  assets: { directory: './dist', binding: 'ASSETS', run_worker_first: true, not_found_handling: '404-page' },
  vars: { ROOT },
  // Daily totals for the EZ Trivia browser Daily. The table is in daily-counts.sql.
  d1_databases: [{ binding: 'DB', database_name: 'eztrivia-daily-counts', database_id: 'b5f175eb-420f-4253-bd25-45012aad94d9' }],
  routes: [ROOT, ...games.map(g => `${g.slug}.${ROOT}`)].map(pattern => ({ pattern, custom_domain: true }))
}, null, 2) + '\n');
console.log(`Built ${urls.length} pages for ${games.length} games on ${ROOT}`);
