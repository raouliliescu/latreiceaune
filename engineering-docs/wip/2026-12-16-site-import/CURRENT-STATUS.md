# Workstream Current Status: Site Import

Name: `site-import`

Start date: `2026-12-16`

State: active

Branch prefix: `ws-site-import/`

Branch association: `ws-site-import/extract-tarball`

Target branch: `main` (`git merge --no-ff` under local-first exception in `WORKFLOW-LOCAL.md`)

## Goal

Import the static website files from `raoul-website.tar.gz`, organize the La Trei Ceaune site under `proiecte/latreiceaune/`, verify them with headless Chromium browser checks, and run the local preview server.

## Current State

- Initial bootstrap baseline committed on `main` (`9a1cd9d`), excluding `raoul-website.tar.gz`.
- Extracted website files from `website/` inside `raoul-website.tar.gz` into `site/` (`5acb244`), then moved La Trei Ceaune site files (`index.html`, `meniu.html`, `reteta.html`, `styles.css`, `app.js`, `recipes.js`, `assets/`) into `proiecte/latreiceaune/` and deleted `sah/` per product owner request.
- Extracted all 8 individual jar images from `proiecte/latreiceaune/assets/borcane.jpeg` into transparent PNG cutouts under `proiecte/latreiceaune/assets/borcane/` so each jar renders natively on the site's dark background.
- Built the `#homemade` section on `proiecte/latreiceaune/index.html` and the dedicated `proiecte/latreiceaune/homemade.html` page with 8 individual jar cards in a 3-column desktop grid (`.jar-grid`, 2 columns on tablet, 1 on mobile; `.jar-card`: jar + title on the front, hover/tap detail window `.jar-detail-window` with volume, description, taste, and pairings), plus CTA buttons in hero, pillars, menu filter bar, and navbar, and WhatsApp `0740 151 365` bar.
- Updated `site/checks/check.py`, `site/README.md`, and `WORKFLOW-LOCAL.md` to target `proiecte/latreiceaune/`.
- Gate passed on `proiecte/latreiceaune/`: `/opt/playwright/venv/bin/python site/checks/check.py` (plus explicit checks on `homemade.html`, `meniu.html`, `reteta.html`, and jar hover popup verification) verified desktop (`1440x920`) and mobile (`390x844`) with 0 HTTP/console/page errors, `<main>` rendered, and 0 horizontal overflow; `git diff --check` passed.
- Restructure and homemade jars section committed on `ws-site-import/extract-tarball` (`2ab57f0`); resumed branch after pausing `ws-bicla/init` (`2d9660f`).
- Added dedicated photography to all 24 menu items in `proiecte/latreiceaune/app.js` (`bdbe594`) and replaced `ciolan-clasic` with `ciolan-paine-bere` (*Ciolan Fiert în Bere, Servit în Pâine*, cu sau fără mujdei de usturoi) (`decc43d`).
- Processed `proiecte/latreiceaune/assets/3 ceaune sigla.jpg` into transparent warm antique-gold & ember-glow PNGs (`assets/sigla-latreiceaune.png` and `assets/sigla-ceaune.png`) and integrated the logo across all 4 pages (`0e6353c`).
- Updated homemade products wording across `index.html`, `meniu.html`, and `homemade.html` to **Produse de Casă** (removing "borcan"/"la borcan" wording per product owner request).
- Replaced the hero photo with an outdoor wood-fired offset smoker against a green, sunny nature background (`proiecte/latreiceaune/assets/hero-smoker-nature.jpg`).
- Updated the entire site (`proiecte/latreiceaune/styles.css`, `index.html`, `meniu.html`, `reteta.html`, `homemade.html`, `app.js`) to a warmer, lighter, and airier design: sunlit milk-ivory (`#fffdf9`), warm champagne (`#fff7eb`), and vanilla-cream (`#fff9ed`) surfaces; warm honey-apricot and pastel buttons (`#ffd98e -> #ffb563`); new warm editorial & humanist typography (`Lora` 600, `DM Sans`, `Outfit`) in roasted cocoa/chestnut/caramel tones (`#4a3222` / `#593f2e` / `#7c614d`); warm amber-cinnamon logo variants (`assets/sigla-latreiceaune-warm.png`, `assets/sigla-ceaune-warm.png`) on translucent cream-glass badges; and wider section/grid spacing across all pages. Verified with `/opt/playwright/venv/bin/python site/checks/check.py` across all pages plus `git diff --check`.
- Verified all 4 pages (`index.html`, `meniu.html`, `reteta.html`, `homemade.html`) with `/opt/playwright/venv/bin/python site/checks/check.py` (desktop `1440x920`, mobile `390x844`, 0 HTTP/console/page errors, `<main>` rendered, 0 horizontal overflow) and `git diff --check`.
- Per product owner direction (2026-12-19): kept `raoul-website.tar.gz` untracked locally (excluded from git history), configured `origin` as `git@github.com:raouliliescu/latreiceaune.git`, integrated `ws-site-import/extract-tarball` into `main` via `git merge --no-ff` (`39af989`), and pushed `main` and `ws-site-import/extract-tarball` (excluding `ws-bicla/init`).
- Added GitHub Pages deployment workflow at `.github/workflows/deploy-pages.yml` publishing only `proiecte/latreiceaune/` on pushes to `main` (touching `proiecte/latreiceaune/**` or the workflow) and via `workflow_dispatch`.
- Added the new **Ciolan de Porc Crocant** dish (`60 lei`, id `ciolan-crocant`) in `proiecte/latreiceaune/app.js` and its full recipe in `proiecte/latreiceaune/recipes.js`, displaying the static `proiecte/latreiceaune/assets/ciolan.jpeg` photo and opening `proiecte/latreiceaune/assets/ciolan.mp4` in a modal video window (`#videoModalBackdrop`) on mouse hover (plus click/tap and keyboard `Enter`/`Space`, styled in `proiecte/latreiceaune/styles.css`). Verified across `index.html`, `meniu.html`, `reteta.html`, `reteta.html?id=ciolan-crocant`, and `homemade.html` on desktop (`1440x920`) and mobile (`390x844`), including hover-to-open video playback (`readyState: 4`, `paused: false`), with 0 HTTP/console/page errors and 0 horizontal overflow.

## Planned Next Step

Enable GitHub Pages (`Settings -> Pages -> Build and deployment -> Source: GitHub Actions`) on `raouliliescu/latreiceaune` if not already enabled, verify the live GitHub Pages URL (including the **Ciolan de Porc Crocant** hover video), and decide whether to replace Google Fonts CDN `<link>` tags with local fonts per `WORKFLOW-LOCAL.md` rule 3.

## Document Index

- [Intake decisions](intake-dispositions.md) — open when checking or recording intake decisions.

## Open Threads

- Confirm whether Google Fonts CDN `<link>` tags from the imported HTML should remain or be replaced with local fonts per `WORKFLOW-LOCAL.md` rule 3.
