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
- Local preview server running on `http://0.0.0.0:8000/` serving `proiecte/latreiceaune/` (`HTTP 200 OK` verified), and `/opt/playwright/venv/bin/python site/checks/check.py` re-verified across `index.html`, `meniu.html`, `reteta.html`.

## Planned Next Step

Review the local preview at `http://localhost:8000/`, decide whether to keep or remove `raoul-website.tar.gz`, and when ready integrate into `main` with `git merge --no-ff`.

## Document Index

- [Intake decisions](intake-dispositions.md) — open when checking or recording intake decisions.

## Open Threads

- Confirm with product owner whether `raoul-website.tar.gz` should remain in the project root or be removed after verification.
- Confirm whether Google Fonts CDN `<link>` tags from the imported HTML should remain or be replaced with local fonts per `WORKFLOW-LOCAL.md` rule 3.
