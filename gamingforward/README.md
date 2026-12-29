# Gaming Forward

The games home page, plus one page per game on its own subdomain. One Cloudflare Worker serves all of them.

- `site.mjs`: the domain, the games and all the copy. Change `ROOT` here to move to a new domain.
- `build.mjs`: writes `dist/` and `wrangler.json` (both generated, not committed).
- `videos.json`: the videos on each game's pages. `sync-videos.mjs` adds new YouTube uploads, and the "Add new videos to Gaming Forward" workflow runs it every three hours and publishes the result.
- `support/`: the common questions on each phone game's support page.
- `worker.mjs`: picks the page from the hostname. It also serves the EZ Trivia browser Daily at `eztrivia.<ROOT>/daily`, from `docs/` in the EZTrivia repository. Change the Daily there, not here. The apps' shared scores link to that address, so keep it working if the domain changes.
- `daily-counts.mjs`: counts visits, starts, finishes, shares and store taps on that Daily, as daily totals per source in the `eztrivia-daily-counts` D1 database (`daily-counts.sql`). `/daily/report?key=...` shows them; the key is the Worker's `REPORT_KEY` secret. Test with `node --test daily-counts.test.mjs`.
- `public/assets/`: styles, quiz, fonts and pictures.
- `swap-picture.py`: replaces one picture everywhere it's used. See Pictures below.
- `public/files/<key>/`: full-size press pictures and icons. The build zips each folder into that game's press kit. Ultimate Tic Tac Toe uses the kit already in `../Ultttt/press/`.
- `policies/`: copies of the published privacy policies and terms. After a policy changes at its source, run `node sync-policies.mjs` and rebuild.

Build and publish (needs a Cloudflare token for the account that holds the domain):

```
node build.mjs
npx wrangler@4.177.0 deploy
```

Deploying creates the DNS records and certificates for every hostname in `wrangler.json`.

`app-ads.txt` and the original privacy and support pages stay on killjoy00.github.io, because the app stores and AdMob point there.

## Pictures

To replace a picture, give the game's slug, the slot and the new file:

```
python3 swap-picture.py princesspower play ~/new-picture.png
```

The slots are `play` (home page), `share` (link previews), `1`, `2` and so on (game page, in order), `icon`, or a press picture's name such as `castle`. It crops around the middle and saves every size. Add `--at 0.2` to keep more of the left (0) or right (1), or the top or bottom on a tall picture. If the picture shows something different, change its description in `site.mjs`: `shots` for the game page, `files` for press pictures.

## Roblox links

A Roblox Share Link lets Creator Dashboard show how many players come from this site. Make one in Creations > Share Links with custom launch data `web_home`, then add it to the game in `site.mjs` as `robloxLink`. The home page, game page and press kit all use it. A game without one links to its normal Roblox page.

New videos need the game's name in the title. For Star/Run and EZ Trivia, put Roblox in the title too if it shows the Roblox version. A video that names no game, or more than one, is left off. To change a title, move a video to another game or hide it (`"hide": true`), edit `videos.json`.

When a Roblox game gets a phone version, add `ios` and `android` to it in `site.mjs`, plus its policy in `policies/` and questions in `support/`.

Copy and look follow Pack One: `docs/PACK-ONE-WRITING-GUIDELINES.md` and `docs/DESIGN-SYSTEM.md` in mtg-ev-analyzer. Use real gameplay for pictures, not key art. EZ Trivia: Showdown and Deep Trouble use their Roblox listing artwork until there are screenshots.
