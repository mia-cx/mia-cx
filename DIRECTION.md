<!-- @format -->

# Direction

mia.cx is Mia Riezebos's personal site, with work, writing, biography, and contact details. Keep its existing visual
identity and shared reading-page typography when adding content.

The active site lives in `apps/mia.cx` on `main`. The root checkout may still use the older `legacy` branch; start new
work from `origin/main` in a separate worktree. Cloudflare Workers serves the prerendered site at `https://mia.cx`.

Releases follow Caelestis: GitHub Actions deploys every push to `main` to `https://staging.mia.cx`, and only a merged
Changesets release pull request deploys to production. Visitor-facing changes carry a `@mia-cx/mia.cx` changeset. CI
uses the organisation's Cloudflare account variable and token rather than Cloudflare's own Git builds.

## Content

The homepage and /about open with the work Mia wants and how to reach her, because hiring managers and clients read those
first. Featured projects each have a page that tells them the problem, her choices and her part in it, with pictures.
Product sites serve the products' own users.

Work and posts live in one Obsidian vault, `vaults/`, mounted at the site root by `apps/mia.cx/svartz.config.ts`, so its
`work/` and `blog/` folders are `/work` and `/blog` and wikilinks cross between them. A Project is a flat note or a
folder in `work/` with an `index.md` overview; every other note in a project folder is a Project post, with one page at
`/work/<project>/<post>`, listed on its project's page and on /blog. /work lists projects only. Drafts of project posts
live in their project folder with `draft: true` (see `vaults/README.md`). Svartz indexes the vault and hands over each
body as Markdown; the site renders and styles everything itself, and its pages and layout stay in `apps/mia.cx`. Fix
gaps in what Svartz publishes in `mia-cx/svartz` rather than working around them here where you can.

## Textile policies

Host Textile's public terms at `/textile/terms` and privacy policy at `/textile/privacy`. Keep both reachable from the
site footer and linked to each other.

These policies cover Textile's Discord application and the hosted Discord MCP relay. The implementation lives in
`mia-cx/discord-mcp`, not this repository. Check that implementation and its deployed infrastructure before changing
data-handling claims. Discord OAuth identifies the caller; each request's separate bot token determines Discord access.
Do not describe OAuth as proof of bot ownership or personal server permissions.

The policies name Mia Riezebos as operator and use the site's existing contact address. Keep their effective date
current when materially changing the published terms.

## Printing and the CV

Every page that isn't an Article prints Mia's CV; Articles print themselves, and index pages add an Appendix (terms in
`CONTEXT.md`). The CV is two A4 pages in the site's own look, in two Themes: Colour on dark paper, Print on white with
the field multiplied in like ink. `/cv` and `/cv.pdf` are the only Worker-rendered routes; role presets live in Workers
KV. The print mechanism is the workspace package `@mia-cx/print`, kept free of CV specifics so Svartz can adopt it. All
of it shipped in 0.1.1 (PRD #86). `/cv.pdf` prints through Cloudflare Browser Rendering on the free plan's daily browser
time, so each render is cached for the day. Safari prints Articles inside page margins, because it can't repeat padding
across pages, and there the field stops at those margins. The site's light theme (#90) takes the Print theme's palette,
but the field stays light floating over the page, as in dark; multiplying it in as ink hid it behind the text.

## Narration

Posts that opt in with `narration: true` are read aloud in Mia's own cloned voice (ElevenLabs, Eleven v4), with the word
being spoken highlighted by `<mia-marker>` (#66). Audio is generated in CI, never per request, and stored in one R2
bucket shared by every environment under a hash of the exact text it reads, so text and audio can never disagree. Each
section (a heading and what follows) is read in one request, which gives the voice whole passages to read; the cost is
that an edit re-reads its whole section, not just its paragraph. Sections keep ElevenLabs' timing for every character,
so a change to how text splits into words needs no new audio. A budget guard stops any run over 25,000 characters unless
it is given a bigger budget. How it works and how to run it locally: `apps/mia.cx/README.md`.

It shipped in 0.4.0, with four posts narrated. The player is a play button and a speed button (1.0× to 2.5×, pitch
kept), atop the left gutter on wide screens and floating at the bottom left elsewhere; the moving highlight is the
progress, so there is no time or progress bar. Clicking a word seeks 0.3 s before it, with a fade, and the arrow keys
skip between paragraphs. Still open from #66: spoken cues for images and code blocks.

## Settings

The header's Settings popover (#169) holds the reader's theme, reduced motion, the field, pausing narration while
selecting, double-click speed, and funny mode. Each persists in `localStorage` (`$lib/settings`), and theme, motion and
field apply before first paint from `app.html`, so `app.css` and the field follow `data-motion`, not the media query.
Funny mode makes the narration a cassette tape, with the pitch following the speed: a seek winds there (sped up forward,
reversed back) and slows into the reader's playback speed, a pause is a tape stop and a play a tape start. It plays the
decoded audio through Web Audio for each move, then hands back to the audio element. Every wind takes 1.2 s; a distance
outside what the max wind speed covers cuts to where a wind can cover the rest. Reduced motion keeps the plain fades.
