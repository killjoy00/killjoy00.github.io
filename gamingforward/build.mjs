// Writes dist/ and wrangler.json from site.mjs. No dependencies.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { ROOT, NAME, games, browser } from './site.mjs';

const here = new URL('./', import.meta.url);
const at = p => new URL(p, here);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const home = `https://${ROOT}/`;
const url = g => `https://${g.slug}.${ROOT}/`;

// Lossy WebP keeps its height in bytes 28 and 29, so the page can reserve the right space.
const shotHeight = (g, i) => readFileSync(at(`public/assets/${g.key}-${i + 1}.webp`)).readUInt16LE(28) & 0x3fff;
const get = g => `<p class="get"><a href="https://apps.apple.com/us/app/id${g.ios}">App Store</a><a href="https://play.google.com/store/apps/details?id=${g.android}">Google Play</a></p>`;
const links = l => l.map(([t, h]) => `<a href="${h}">${t}</a>`).join(' ');

const page = ({ title, description, canonical, share, icon, extra = '', quiz, nav = '', body, footer }) => `<!doctype html>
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
<div class="top"><header><a class="name" href="${home}">${NAME}</a>${nav && `<nav>${nav}</nav>`}</header></div>
<main>
${body}
</main>
<footer>${footer}</footer>
${quiz ? '<script src="/assets/home.js"></script>\n' : ''}</body>
</html>
`;

const hub = page({
  title: `${NAME}: phone and browser games`,
  description: 'Pop Legends, Star/Run, EZ Trivia, Ultimate Tic/Tac/Toe and Gold Rush Prospecting for iPhone and Android, plus three games to play in a browser.',
  canonical: home, share: 'home', icon: 'pop',
  body: `<h1>Games</h1>
<p class="intro">Free to download for iPhone and Android.</p>
<ul class="list">
${games.map((g, i) => `<li><a href="${url(g)}" tabindex="-1" aria-hidden="true"><img src="/assets/${g.key}-play.webp" width="720" height="480" alt=""${i > 1 ? ' loading="lazy"' : ''}></a><div><h2><a href="${url(g)}">${esc(g.name)}</a></h2><p>${esc(g.line)}</p><div class="links"><a href="https://apps.apple.com/us/app/id${g.ios}" aria-label="${esc(g.name)} on the App Store">App Store</a><a href="https://play.google.com/store/apps/details?id=${g.android}" aria-label="${esc(g.name)} on Google Play">Google Play</a></div></div></li>`).join('\n')}
</ul>
<section class="part"><h2>Browser games</h2>
<dl class="plain">
${browser.map(([n, h, d]) => `<div><dt><a href="${h}">${n}</a></dt><dd>${esc(d)}</dd></div>`).join('\n')}
</dl></section>`,
  footer: 'Support and privacy links are on each game’s page.'
});

const gamePage = g => page({
  title: `${g.name}, a ${g.kind} game for iPhone and Android`.replace('game game', 'game'),
  description: g.line,
  canonical: url(g), share: g.key, icon: g.key, quiz: g.quiz,
  extra: `<meta name="apple-itunes-app" content="app-id=${g.ios}">\n`,
  nav: `<a href="${home}">All games</a>`,
  body: `<div class="about"><h1>${esc(g.name)}</h1>${g.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
${get(g)}
<div class="shots">${g.shots.map((alt, i) => `<img src="/assets/${g.key}-${i + 1}.webp" width="600" height="${shotHeight(g, i)}" alt="${esc(alt)}">`).join('')}</div>
${g.quiz ? '<section class="part"><h2>Try five questions</h2><div class="quiz" id="quiz"><noscript><p>The quiz needs JavaScript.</p></noscript></div></section>' : ''}${g.video ? '<section class="part"><h2>Trailer</h2><video controls playsinline preload="metadata" src="/assets/ttt-trailer.mp4#t=8" aria-label="Ultimate Tic/Tac/Toe trailer"></video></section>' : ''}`,
  footer: links(g.links)
});

rmSync(at('dist'), { recursive: true, force: true });
mkdirSync(at('dist'));
cpSync(at('public'), at('dist'), { recursive: true });
const put = (p, s) => { mkdirSync(new URL('./', at(`dist/${p}`)), { recursive: true }); writeFileSync(at(`dist/${p}`), s); };
put('index.html', hub);
games.forEach(g => put(`g/${g.slug}/index.html`, gamePage(g)));
put('404.html', page({ title: `Page not found: ${NAME}`, description: 'Page not found.', canonical: home, share: 'home', icon: 'pop', body: `<h1>Page not found</h1><p class="intro"><a href="${home}">See all the games</a></p>`, footer: '' }));
put('robots.txt', 'User-agent: *\nAllow: /\n');

writeFileSync(at('wrangler.json'), JSON.stringify({
  name: 'gamingforward', main: 'worker.mjs', compatibility_date: '2026-12-01', workers_dev: false, preview_urls: false,
  assets: { directory: './dist', binding: 'ASSETS', run_worker_first: true, not_found_handling: '404-page' },
  vars: { ROOT },
  routes: [ROOT, ...games.map(g => `${g.slug}.${ROOT}`)].map(pattern => ({ pattern, custom_domain: true }))
}, null, 2) + '\n');
console.log(`Built the hub and ${games.length} game pages for ${ROOT}`);
