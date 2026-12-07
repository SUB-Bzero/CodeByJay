# JayStack — portfolio

Personal portfolio for **Jay** (`CodeByJay`) — full-stack developer & cloud engineer, Pretoria, ZA.

**Live:** <https://codebyjay.vercel.app>

Dark, neon-accented, single-page site built with **React 19 + TypeScript + Vite + Tailwind CSS v4**.
No UI library, no animation dependency, no icon package — everything is hand-built and the whole
bundle is ~84 kB gzipped.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # serve the production build
```

## What's inside

| Section | Purpose |
|---|---|
| Hero | Name, positioning, animated code panel with pointer parallax |
| Marquee | Infinite stack ticker |
| Work | Six real projects pulled from the GitHub account, filterable, expandable detail |
| Capabilities | Four skill pillars |
| About | Story + timeline |
| Process | Four-step engagement model |
| Stack | Grouped toolkit |
| Contact | WhatsApp (pre-filled brief) as the primary CTA, plus email and CV download |

## Editing content

**You should only ever need to touch two files:**

- **`src/data/site.ts`** — brand name, role, email, WhatsApp number, location, GitHub, availability line, nav links.
- **`src/data/content.ts`** — projects, capabilities, stats, timeline, stack list.

Anything you change there flows through the whole page. The project cards are fully data-driven;
to add one, copy an object in the `projects` array.

### Swapping the brand name

The site ships as **JayStack**. To rename, change `brand` in `src/data/site.ts`, then update the
`<title>`, meta description and OG tags in `index.html`, plus `public/favicon.svg`.

## Design tokens

Defined in `src/index.css` under `@theme`:

- `ink-950 → ink-600` — background and surface ramp
- `mint-300/400/500` — primary accent
- `aqua-400/500` — secondary accent
- `iris-300/400/500` — tertiary accent
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (code/labels) — self-hosted via `@fontsource-variable`

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus rings, `aria-expanded` on toggles
- All motion respects `prefers-reduced-motion`
- Pointer parallax is disabled on coarse pointers (touch)
- Fonts are self-hosted and subset by `@fontsource` — no runtime Google Fonts request
- Immutable asset caching configured in `vercel.json`

## Deploy

**Vercel** (recommended — config already committed):

```bash
npx vercel        # or import the repo at vercel.com/new
```

Any static host works too: the build output in `dist/` is plain HTML/CSS/JS.
For Netlify or Firebase Hosting, point the publish directory at `dist`.

## CV

`cv/build_cv.py` generates a one-page A4 CV into `public/`, so it's served from the site root:
**`/Jay-Full-Stack-Developer-CV.pdf`**. It's linked from the nav, the hero and the contact section.

```bash
./.venv-pdf/bin/python cv/build_cv.py    # regenerate after editing the content dicts
```

The CV content lives in plain Python constants at the top of the script, mirroring
`src/data/content.ts` — including Education and spoken languages.

The masthead prints **"Available on request"** where the phone number would go. The PDF is
publicly served from the site, so the number is kept for people who ask rather than exposed to
scrapers. To change it, edit the `PHONE` constant at the top of the script.

### Social preview card

`cv/build_og_image.py` renders `public/og-image.png`, the 1200x630 card used by
`og:image` and `twitter:image`. It must stay a **PNG**: no social platform renders an
SVG for `og:image`, so an SVG produces a blank preview on LinkedIn, WhatsApp, X and Slack.

```bash
./.venv-pdf/bin/python cv/build_og_image.py   # after changing the tagline or palette
```

## GitHub repo metadata

Descriptions, homepages and topics for all eight public repos are written out in
**[`docs/github-repo-descriptions.md`](docs/github-repo-descriptions.md)**, ready to copy-paste.

To apply them all at once:

```bash
GH_TOKEN=ghp_yourtoken bash scripts/update-github-repos.sh
```

Needs a **classic** PAT with the `repo` scope — GitHub App tokens cannot write repo metadata.

## GitHub profile README

A ready-to-publish profile README lives in **[`examples/profile-repo/`](examples/profile-repo/)** —
banner SVG, README and setup steps.

> Note: the special repo must be named **`SUB-Bzero`** (matching the username), not `.github`.
> Setup steps are in [`examples/profile-repo/SETUP.md`](examples/profile-repo/SETUP.md).

## To do before you publish

- [x] Real email set: `codebyjay.dev@gmail.com` (in `src/data/site.ts`)
- [x] WhatsApp set: `+27 69 548 4802` — used in the nav, contact and footer CTAs
- [x] CV deliberately prints **"Available on request"** instead of the phone number: the PDF is
      public on the site, so the number is kept for people who ask rather than exposed to scrapers
- [ ] Confirm the domain in `public/robots.txt`
- [ ] Add real screenshots to each project card if you want visuals
- [ ] Register the domain
