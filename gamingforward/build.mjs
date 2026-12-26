// Writes dist/ and wrangler.json from site.mjs. No dependencies.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { ROOT, NAME, games, browser } from './site.mjs';

const here = new URL('./', import.meta.url);
const at = p => new URL(p, here);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const home = `https://${ROOT}/`;
const url = g => `https://${g.slug}.${ROOT}/`;

const ezArt = '<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="70" cy="110" r="88" fill="#ffb547"/><circle cx="350" cy="70" r="66" fill="#43d6a4"/><circle cx="370" cy="470" r="120" fill="#ff5c95"/><circle cx="40" cy="450" r="62" fill="#4cb8ff"/><rect x="104" y="172" width="216" height="216" rx="62" fill="#2b1a78" opacity=".45"/><rect x="92" y="158" width="216" height="216" rx="62" fill="#fff"/><rect x="115" y="181" width="170" height="170" rx="42" fill="#4a32ae"/><path d="M168 243c2-44 66-46 66-6 0 28-32 26-32 54" fill="none" stroke="#fff" stroke-width="21" stroke-linecap="round"/><circle cx="202" cy="324" r="14" fill="#ffc23d"/></svg>';

function boardArt() {
  const boards = ['X..O.X...', '.O.X.....', 'O..X..X..', '...OX...O', 'X.O.X.O.X', '..X...O..', '.X..O....', 'O...X..X.', '..O.X...O'];
  let out = '';
  boards.forEach((b, i) => {
    const x = 20 + (i % 3) * 124, y = 100 + Math.floor(i / 3) * 124, on = i === 4;
    out += `<rect x="${x}" y="${y}" width="112" height="112" rx="16" fill="${on ? '#f4fffd' : '#0a6460'}"/>`;
    [...b].forEach((m, k) => {
      const cx = x + 24 + (k % 3) * 32, cy = y + 24 + Math.floor(k / 3) * 32;
      if (m === 'X') out += `<path d="M${cx - 8} ${cy - 8}l16 16m0-16l-16 16" stroke="${on ? '#0d7f79' : '#8ff0e4'}" stroke-width="6" stroke-linecap="round"/>`;
      else if (m === 'O') out += `<circle cx="${cx}" cy="${cy}" r="8.5" fill="none" stroke="${on ? '#e2603a' : '#ffb596'}" stroke-width="6"/>`;
      else out += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="${on ? '#a9cfca' : '#2c8a84'}"/>`;
    });
  });
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${out}</svg>`;
}
const panelArt = { ez: ezArt, ttt: boardArt() };

const panel = g => `<a class="p ${g.key}" href="${url(g)}">${panelArt[g.key] ?? `<img src="/assets/${g.key}-panel.webp" alt="">`}<span><b>${esc(g.short ?? g.name)}</b><i>${esc(g.kind)}</i></span></a>`;
const get = g => `<p class="get"><a href="https://apps.apple.com/us/app/id${g.ios}">App Store</a><a href="https://play.google.com/store/apps/details?id=${g.android}">Google Play</a></p>`;
const shots = (g, from, to) => g.shots.slice(from, to).map((alt, i) => `<img loading="lazy" src="/assets/${g.key}-${from + i + 1}.webp" width="560" height="1217" alt="${esc(alt)}">`).join('');
const media = g => g.quiz ? '<div class="quiz" id="quiz"><noscript><p>Turn on JavaScript to try five questions here.</p></noscript></div>'
  : g.video ? '<video controls playsinline preload="none" poster="/assets/ttt-poster.webp" src="/assets/ttt-trailer.mp4" aria-label="Ultimate Tic/Tac/Toe gameplay trailer"></video>'
  : `<div class="shots">${shots(g, 0, 3)}</div>`;
const section = (g, own) => `<section class="g ${g.key}" id="${g.slug}"><div class="in"><div class="t"><${own ? 'h1' : 'h2'}>${own ? esc(g.name) : `<a href="${url(g)}">${esc(g.name)}</a>`}</${own ? 'h1' : 'h2'}><p class="lead">${esc(g.lead)}</p><p>${esc(g.body)}</p>${get(g)}</div>${media(g)}</div></section>`;

const page = ({ title, description, canonical, share, theme, icon, extra = '', quiz, nav, body, footer }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="${theme}">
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
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/home.css">
</head>
<body>
<a class="skip" href="#games">Skip to the games</a>
<header><a class="mark" href="${home}">${NAME}</a><nav aria-label="Main">${nav}</nav></header>
<main id="games">
${body}
</main>
<footer id="support">${footer}<p>App Store is a trademark of Apple Inc. Google Play is a trademark of Google LLC.</p></footer>
${quiz ? '<script src="/assets/home.js"></script>\n' : ''}</body>
</html>
`;

const links = l => l.map(([t, h]) => `<a href="${h}">${t}</a>`).join(' ');

const hub = page({
  title: `${NAME}: free phone and browser games`,
  description: 'Pop Legends, Star/Run, EZ Trivia, Ultimate Tic/Tac/Toe and Gold Rush Prospecting. Free to download on the App Store and Google Play, plus party and strategy games to play in your browser.',
  canonical: home, share: 'home', theme: '#ffd21f', icon: 'pop', quiz: true,
  nav: '<a href="#eztrivia">Quick quiz</a><a href="#browser">Play in browser</a><a href="#support">Support</a>',
  body: `<div class="pick"><h1>Pick a game</h1><p>All five are free to download on iPhone and Android.</p></div>
<div class="wall">${games.map(panel).join('\n')}</div>
${games.map(g => section(g)).join('\n')}
<section class="web" id="browser"><h2>Play in your browser</h2><p>Nothing to install. These are smaller projects and still changing.</p><div class="three">${browser.map(([c, n, h, d, cta]) => `<a class="${c}" href="${h}"><b>${n}</b><span>${esc(d)}</span><i>${cta}</i></a>`).join('')}</div></section>`,
  footer: `<h2>Support and privacy</h2><ul>${games.map(g => `<li><b>${esc(g.name)}</b> ${links(g.links)}</li>`).join('')}<li><b>Polarized</b> <a href="https://polarized.planitnow.us/privacy">Privacy</a></li></ul>`
});

const gamePage = g => {
  const more = g.quiz || g.video ? shots(g, 0) : shots(g, 3);
  return page({
    title: `${g.name}: ${g.kind.toLowerCase()} for iPhone and Android`,
    description: `${g.lead} Free to download on the App Store and Google Play.`,
    canonical: url(g), share: g.key, theme: g.theme, icon: g.key, quiz: g.quiz,
    extra: `<meta name="apple-itunes-app" content="app-id=${g.ios}">\n`,
    nav: `<a href="${home}">All games</a><a href="#support">Support</a>`,
    body: `${section(g, true)}
<section class="g ${g.key} more"><div class="shots n${g.quiz || g.video ? g.shots.length : g.shots.length - 3}">${more}</div></section>
<div class="pick"><h2>More games</h2></div>
<div class="wall small">${games.filter(x => x !== g).map(panel).join('\n')}</div>`,
    footer: `<h2>${esc(g.name)} support and privacy</h2><ul><li>${links(g.links)}</li></ul>`
  });
};

rmSync(at('dist'), { recursive: true, force: true });
mkdirSync(at('dist'));
cpSync(at('public'), at('dist'), { recursive: true });
const put = (p, s) => { mkdirSync(new URL('./', at(`dist/${p}`)), { recursive: true }); writeFileSync(at(`dist/${p}`), s); };
put('index.html', hub);
games.forEach(g => put(`g/${g.slug}/index.html`, gamePage(g)));
put('404.html', page({ title: `Page not found: ${NAME}`, description: 'That page is not here.', canonical: home, share: 'home', theme: '#ffd21f', icon: 'pop', nav: `<a href="${home}">All games</a>`, body: `<div class="pick"><h1>That page isn't here</h1><p><a href="${home}">See all the games</a></p></div>`, footer: '' }));
put('robots.txt', 'User-agent: *\nAllow: /\n');

writeFileSync(at('wrangler.json'), JSON.stringify({
  name: 'gamingforward', main: 'worker.mjs', compatibility_date: '2026-12-01', workers_dev: false, preview_urls: false,
  assets: { directory: './dist', binding: 'ASSETS', run_worker_first: true, not_found_handling: '404-page' },
  vars: { ROOT },
  routes: [ROOT, ...games.map(g => `${g.slug}.${ROOT}`)].map(pattern => ({ pattern, custom_domain: true }))
}, null, 2) + '\n');
console.log(`Built the hub and ${games.length} game pages for ${ROOT}`);
