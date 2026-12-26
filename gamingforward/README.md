# Gaming Forward

The games home page, plus one page per game on its own subdomain. One Cloudflare Worker serves all of them.

- `site.mjs`: the domain, the games and all the copy. Change `ROOT` here to move to a new domain.
- `build.mjs`: writes `dist/` and `wrangler.json` (both generated, not committed).
- `worker.mjs`: picks the page from the hostname.
- `public/assets/`: styles, quiz, fonts and pictures.

Build and publish (needs a Cloudflare token for the account that holds the domain):

```
node build.mjs
npx wrangler@4.177.0 deploy
```

Deploying creates the DNS records and certificates for every hostname in `wrangler.json`.

`app-ads.txt`, the privacy pages and the support pages stay on killjoy00.github.io, because the app stores and AdMob point there.

Copy and look follow Pack One: `docs/PACK-ONE-WRITING-GUIDELINES.md` and `docs/DESIGN-SYSTEM.md` in mtg-ev-analyzer. Use real gameplay for pictures, not key art.
