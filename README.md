# Muhammad Ilyas Adil — Personal Portfolio

## CloudExify Web Development Internship — Month 1, Project 1

- **Name:** Muhammad Ilyas Adil
- **Registration Number:** _[CX-INT-2026-GEN-0211]_
- **Build Track chosen:** Terminal Coder
- **Live Vercel link:** [https://cloudexify-web-p1-adilktk.vercel.app](https://cloudexify-web-p1-adilktk.vercel.app)

## Signature Feature(s) implemented

This project implements all five listed signature features (more than the required minimum of one):

1. **Live theme switcher** — toggle between dark/light terminal themes via the ◐ button in the nav, preference saved in `localStorage`.
2. **Typewriter hero intro** — a boot-sequence terminal window types out `whoami`, `ls projects/`, and a role line that loops through several titles.
3. **Scroll-triggered skill bars** — skill "install bars" animate from 0 → value (with a live percentage counter) only when scrolled into view, using `IntersectionObserver`.
4. **Live project filter** — filter buttons styled as `grep --tag=...` show/hide project cards by tech tag with no page reload.
5. **Hidden easter egg** — entering the Konami code (↑ ↑ ↓ ↓ ← → ← → b a) reveals an "Achievement Unlocked" badge overlay.

## Tech stack

HTML5, CSS3 (mobile-first, CSS variables for theming), vanilla JavaScript. No frameworks, no build step — deploys to Vercel as a static site.

## Structure

```text
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── resume.pdf
│   ├── screenshots/
│   │   ├── desktop.png
│   │   └── mobile.png
│   └── sfx/
│       ├── click.mp3
│       ├── hover.mp3
│       ├── pop.mp3
│       └── card-in.mp3
└── README.md
```

## Sound effects

Short sounds play on click/hover/card-entrance and skill-bar fill. If any file is missing, the site works normally and silently skips audio — nothing breaks.

## Screenshots

### Desktop

![Desktop view](assets/screenshots/desktop.png)

### Mobile

![Mobile view](assets/screenshots/mobile.png)

## Deployment (Vercel)

1. Push this folder to a public GitHub repository.
2. Go to vercel.com → sign in with GitHub → **Add New Project** → import this repo.
3. Framework preset: **Other** (static site, no build command needed).
4. Click **Deploy** — the live `.vercel.app` link auto-redeploys on every `git push`.
