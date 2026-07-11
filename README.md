# Muhammad Ilyas Adil — Personal Portfolio

## CloudExify Web Development Internship — Month 1, Project 1

- **Name:** Muhammad Ilyas Adil
- **Registration Number:** _[add yours here]_
- **Build Track chosen:** Terminal Coder
- **Live Vercel link:** _[add after deploying — must end in .vercel.app or a custom domain]_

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
│   ├── resume.pdf        ← add your resume here (linked from the hero button)
│   └── sfx/               ← optional sound effects (see below)
└── README.md
```

## Sound effects (optional)

The site is wired to play short sounds on click/hover/card-entrance if these files exist in `assets/sfx/`:
`click.mp3`, `hover.mp3`, `pop.mp3`, `card-in.mp3`. If they're missing, the site works normally and silently skips audio — nothing breaks. Source free/CC0 sounds from sites like freesound.org, mixkit.co, or pixabay.com/sound-effects (check each file's license before use).

## Screenshots

### Desktop

![Desktop view](assets/screenshots/desktop.png)

### Mobile

![Mobile view](assets/screenshots/mobile.png)

## Deployment (Vercel)

1. Push this folder to a public GitHub repository.
2. Go to vercel.com → sign in with GitHub → **Add New Project** → import this repo.
3. Framework preset: **Other** (static site, no build command needed).
4. Click **Deploy** — copy the live `.vercel.app` link into this README and your submission form.
