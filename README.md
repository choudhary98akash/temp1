# Neev — a SAHAS India initiative

A complete, responsive concept website for **Neev Sahas**, designed to feel like a template any NGO would be proud to own. Eleven pages, a shared design system, working interactions, the real NEEV emblem, and honest placeholders where real data is not yet available.

## What I found when I digged deeper

The name is not invented — it has roots:

- **SAHAS** = *Social Action for Human Aid & Solidarity*, founded in **1995** in **New Delhi** by **Sunita Palita**, a development professional, anthropologist and journalist.
- **NEEV** = *Novel Endeavours in Educational Ventures*, one of SAHAS India's three original projects (alongside **SATWIK** — kitchens, and **SWATI** — tailoring).
- The guiding philosophy is **Vasudhaiva Kutumbakam** — *the world is one family*.
- The operating model is **LAN — Local Area Networking**: essentially crowdfunding before the term existed. Resources were requested as small, specific **donations in kind** — pencils, tiles, taps, fabric, a room, pro bono architecture — from neighbours and nearby businesses.
- NEEV ran until the **Right to Education Act (2009)** and achieved **100% scholarship coverage** for over **250 children** across 13 years of schooling. Over **500 families** benefited in total.
- In **2015** the free-leased space had to be vacated; SATWIK and SWATI continued from the founder's home verandah.
- During the pandemic, SWATI produced roughly **50,000 reusable, WHO-aligned masks** through a *pledge a mask* drive.
- The current vision is **SAHAS 1.0** (document the model and offer it as a social franchise with no strings attached) and **SAHAS 2.0** (a shared campus and umbrella structure).
- Real contact details and team names from the public site are used: Nehru Place, New Delhi; `sahasindia.org@gmail.com`; `+91 98102 69851`; Sunita Palita, Rukmesh Rana, Vinod Kaul, Ashok Rana, Rajni Varma, Preeti Pahwa.

Sources consulted: `sahasindia.org` (About, Team, Home), CanvasRebel's interview with Sunita Palita (May 2024), and the SAHAS India fundraiser on Milaap.

> The website brands itself **"Neev — a SAHAS India initiative"** and uses **"Neev Sahas"** as the public-facing movement name, exactly as requested while keeping the real lineage intact.

## Real vs. illustrative

| Item | Status |
| --- | --- |
| Founding year, founder, philosophy, project names, LAN model, 250+/500+/50k figures, team names, contact details, social links | Based on public sources |
| Donation amounts, resource-allocation percentages, the ledger table, testimonial quotes, story articles, volunteer roles, form success messages | **Illustrative demo content** — marked with `*` in the UI where relevant |
| Photography | **Real SAHAS imagery only**: 12 photographs from their public site and published interview, plus the real NEEV emblem extracted from the archive poster. No stock photos remain. Saved in `assets/img/` with credits in `assets/img/CREDITS.md`. |
| Forms | Purely front-end demos. Nothing is stored or transmitted. |

## Run it

Just open `index.html` in a browser — everything is static and dependency-free.

For a local server (recommended):

```bash
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

```
index.html            Home
about.html            Story, values, timeline, team
programs.html         NEEV / SATWIK / SWATI tabs
impact.html           Numbers, sample ledger, voices
stories.html          Filterable field notes + reader dialog
gallery.html          The real SAHAS image library with filters + lightbox
donate.html           In-kind paths + demo donation form
volunteer.html        Roles + demo volunteer form
start-a-neev.html     Social franchise toolkit + interest form
contact.html          Contact details + demo message form
legal.html            Privacy, terms, refund, in-kind policies
assets/css/style.css  The whole design system
assets/js/main.js     All interactions, no libraries
assets/img/           12 real SAHAS images + real NEEV emblem + manifest.json + CREDITS.md
build.js              Generates all pages from a shared shell
fetch-images.js       Re-downloads/refreshes the image library
make-logo.py          Extracts the real NEEV emblem from the archive poster
serve.js              Dependency-free local server (port 8000)
README.md             This file
```

## Image library

The **Gallery** page (`gallery.html`) is linked in the header and footer. It shows all real SAHAS images, filterable by theme, with a lightbox that displays the caption, credit, licence note and original source.

- `assets/img/manifest.json` is the single source of truth for image metadata. `build.js` reads it to generate the gallery.
- `assets/img/CREDITS.md` lists every file with its source and usage note.
- The header, footer and favicon use `assets/img/neev-logo.png`, the actual child-on-leaf emblem extracted from the archive poster.
- To refresh the library, run `python make-logo.py`, then `node fetch-images.js`, then `node build.js`.
- To add more real SAHAS images, add them to the `real` array in `fetch-images.js`. No stock imagery is used. Nothing depends on a remote CDN at runtime.

## Editing

The pages are generated from `build.js` so the header, footer and styles stay identical everywhere. Edit the page body strings in `build.js`, then run:

```bash
node build.js
```

You can also edit any generated `.html` file directly — the next build will overwrite it, so keep meaningful changes in `build.js`.

Images are declared once in the `IMG` object at the top of `build.js`. Swap those URLs for your own hosted photography.

## Before going live

1. Confirm reuse rights for the real SAHAS photographs and add more consented images from your own community.
2. Verify every figure, remove the `*` demo markers, and connect the real ledger.
3. Wire forms to a backend or CRM and donation form to a compliant payment gateway.
4. Have the legal templates reviewed by a professional for your jurisdiction.
5. Add real analytics, a sitemap, `robots.txt`, Open Graph images and structured data.
6. Get written consent for every story, quote and portrait you publish.
7. Keep the footer line about illustrative content until everything is verified.

## Design notes

- Type: Fraunces (display), Manrope (body), DM Mono (labels), loaded from Google Fonts with system fallbacks.
- Founder moment: Sunita Palita's real portrait is presented as a compact archive plate — full image, no crop, with real context notes and no empty decorative filler; her full story lives on the About page.
- Palette: warm bone paper, plum ink, deep saffron accents, bright saffron highlights, moss.
- Motion: intro curtain, animated page transitions, a live particle-network canvas on every hero, pointer parallax, magnetic buttons, 3D card tilt with light sheen, custom cursor, nav image previews, an interactive LAN map, scroll reveals, animated counters, marquee, accordion, tabs, dialog and toast. Motion-heavy effects are disabled for `prefers-reduced-motion` and coarse pointers.
- Every image has a graceful CSS-gradient fallback, so nothing ever looks broken.
- Accessible: skip link, labelled controls, keyboard-friendly navigation and dialog, semantic landmarks.
