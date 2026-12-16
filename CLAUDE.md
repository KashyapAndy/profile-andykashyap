# profile-andykashyap

Portfolio site, live at anirudhkashyap.io. The main page is one file: all CSS + HTML + JS in `index.html`. No build step.

## Stack
- Vanilla HTML/CSS/JS
- Fonts: Satoshi (Fontshare CDN) — display, body, mono all unified
- Icons: Font Awesome
- Map: Leaflet.js
- Hosting: GitHub Pages

## Key files
- `index.html` — main page
- `soundburst/` — Soundburst product page and privacy policy
- `CNAME` — custom domain; do not remove
- `AnirudhKashyap_Resume.pdf` — linked as Download CV
- `img/` — profile photo, project screenshots, talk photos
- `.agents/skills/`, `.claude/skills/` — design skills installed per device, not in git

## Branches
- `main` — live/production
- `typography-refresh` — DM Mono variant (archived, not merged)
- `typography-satoshi` — merged into main

## Design
Follow the shared `kashyap-design` skill (source: `dev-setup/skills/kashyap-design/`) for colors, type,
motion and writing rules. This site's CSS uses older token names (`--navy` is the cream background,
`--gold` is the olive accent); the skill maps them. Keep the old names here.

Only on this site:
- Section eyebrows kept: My Journey, Career Timeline, AI Learning Log
- Separators: / in toggle hints, | in footer
- Chapter pills: `01/02/03` prefix, monochrome outline style
- Beyond Work grid: 6-col asymmetric (not equal 3-col)
- Bold: timeline bullet metrics only

## Beyond Work grid layout
```
Row 1: Soundburst (span 4) | Conference Talks (span 2)
Row 2: BMW HUD (span 2)   | TWE Whisky (span 2) | Lifelong Learner (span 2)
Row 3: Global Footprint map (span 6)
```
Natural Polyglot card removed — languages folded into Lifelong Learner copy.

## Conventions
- Ask which branch to use before editing. Pushing to `main` updates the live site
- The repo is public. Never add medical or other private data
- No framework, no npm, no build — just edit index.html
