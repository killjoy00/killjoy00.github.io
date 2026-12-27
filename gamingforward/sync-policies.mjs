// Copies the published policies into policies/, so the site shows the same text as the originals the stores link to.
// Run it after a policy changes: node sync-policies.mjs (behind a proxy, set NODE_USE_ENV_PROXY=1)
import { writeFileSync } from 'node:fs';
import { EMAIL, ROOT } from './site.mjs';
const RAW = 'https://raw.githubusercontent.com/killjoy00', WEB = 'https://killjoy00.github.io';
const sources = {
  'pop-privacy': `${RAW}/Poplegends/main/PRIVACY.md`, 'pop-terms': `${RAW}/Poplegends/main/TERMS.md`,
  'star-privacy': `${RAW}/StarRun/main/PRIVACY.md`, 'ez-privacy': `${WEB}/EZTrivia/privacy.html`,
  'gold-privacy': `${WEB}/GoldRush/privacy.html`, 'ttt-privacy': `${WEB}/Ultttt/privacy/`,
  'ttt-terms': `${WEB}/Ultttt/terms/`, 'ttt-privacy-choices': `${WEB}/Ultttt/privacy-choices/`
};
const own = { 'Poplegends/blob/main/PRIVACY.md': '/privacy/', 'Poplegends/blob/main/TERMS.md': '/terms/', 'killjoy00.github.io/Ultttt/privacy/': '/privacy/', 'killjoy00.github.io/Ultttt/terms/': '/terms/', 'killjoy00.github.io/Ultttt/privacy-choices/': '/privacy-choices/' };
const link = (href, base) => {
  if (href.startsWith('#')) return href;
  const u = new URL(href, base).href;
  if (u.endsWith(`.${ROOT}/support/`)) return '/support/';
  const hit = Object.keys(own).find(k => u.endsWith(k));
  return hit ? own[hit] : u;
};

function fromMarkdown(md, base) {
  const inline = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => `<a href="${link(h, base)}">${t}</a>`)
    .replaceAll(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`);
  return md.replace(/\r/g, '').split(/\n{2,}/).map(b => b.trim()).filter(b => b && !/^# /.test(b)).map(b => {
    const h = b.match(/^(##+) (.*)$/);
    if (h) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
    if (/^- /.test(b)) return `<ul>\n${b.split(/\n(?=- )/).map(l => `<li>${inline(l.slice(2).replace(/\n/g, ' '))}</li>`).join('\n')}\n</ul>`;
    return `<p>${inline(b.replace(/\n/g, ' '))}</p>`;
  }).join('\n');
}

function fromHtml(html, base) {
  return html.slice(html.indexOf('</h1>') + 5, html.lastIndexOf('<footer'))
    .replace(/<nav[\s\S]*?<\/nav>/g, '')
    .replace(/<div class="card"><strong>(.*?)<\/strong><span>(.*?)<\/span><\/div>/g, '<p><strong>$1.</strong> $2</p>')
    .replace(/<(\/?)([a-z0-9]+)([^>]*)>/g, (_, end, tag, attrs) => {
      if (!['p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'br'].includes(tag)) return '';
      const href = tag === 'a' && !end && attrs.match(/href="([^"]*)"/);
      return href ? `<a href="${link(href[1], base)}">` : `<${end}${tag}>`;
    })
    .replace(/^\s+/gm, '').trim();
}

for (const [name, url] of Object.entries(sources)) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const text = await r.text();
  let out = url.endsWith('.md') ? fromMarkdown(text, url.replace(`${RAW}/`, 'https://github.com/killjoy00/').replace('/main/', '/blob/main/').replace('killjoy00/killjoy00', 'killjoy00')) : fromHtml(text, url);
  // The one wording change: this copy is hosted by Cloudflare, not GitHub Pages.
  if (name === 'ttt-privacy') {
    const before = out;
    out = out.replace('These information pages are hosted by GitHub Pages. Visiting the website may result in GitHub processing', 'This website is hosted by Cloudflare. Visiting it may result in Cloudflare processing');
    if (out === before) throw new Error('The website section of the Tic/Tac/Toe policy changed. Check it by hand.');
  }
  writeFileSync(new URL(`policies/${name}.html`, import.meta.url), out + '\n');
  console.log(name, out.length);
}
