# AgentTooling site

The organization site for [AgentTooling](https://github.com/AgentTooling),
served at **https://agenttooling.lazyway.io/** by GitHub Pages from `docs/`.
This repository also holds the org's brand assets: the logo and each
repository's social preview card.

## Layout

| Path | What it is |
| --- | --- |
| `brand.mjs` | The single source: palette, logo mark, icons, and the tool list (names, taglines, accents, install anchors) |
| `build-site.mjs` | Writes `docs/index.html`, `docs/favicon.svg`, and `docs/CNAME` |
| `render-images.mjs` | Renders `brand/` (logo PNGs, social cards) and `docs/assets/og.png` with headless Chrome |
| `docs/` | Generated site; GitHub Pages serves this folder as is |
| `brand/` | Generated logo and social preview cards, uploaded to GitHub by hand |

Generated files are committed so Pages needs no build step.

## Update

1. Edit `brand.mjs`. To add a repository, give it an entry in `tools` and an
   icon in `glyphs`; `install` is the anchor of its README's install heading.
2. Run `node build-site.mjs`, and `node render-images.mjs` if a name, tagline,
   color, or icon changed (macOS with Google Chrome; set `CHROME` to use
   another Chromium binary).
3. Commit `docs/` and `brand/` together with the source change.

GitHub has no API for organization avatars or repository social previews, so
upload `brand/agenttooling-logo-1024.png` in the organization's profile
settings and each `brand/social-<repo>.png` under that repository's
**Settings → Social preview**.

## Domain

`agenttooling.lazyway.io` is a DNS-only CNAME to `agenttooling.github.io`.
Keep it unproxied so GitHub can renew the HTTPS certificate.
