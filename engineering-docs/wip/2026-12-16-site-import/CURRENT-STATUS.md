# Workstream Current Status: Site Import

Name: `site-import`

Start date: `2026-12-16`

State: active

Branch prefix: `ws-site-import/`

Branch association: `ws-site-import/extract-tarball`

Target branch: `main` (`git merge --no-ff` under local-first exception in `WORKFLOW-LOCAL.md`)

## Goal

Import the static website files from `raoul-website.tar.gz` into `site/`, verify them with headless Chromium browser checks, and run the local preview server.

## Current State

- Initial bootstrap baseline committed on `main` (`9a1cd9d`), excluding `raoul-website.tar.gz`.
- Extracted website files from `website/` inside `raoul-website.tar.gz` into `site/` (`index.html`, `meniu.html`, `reteta.html`, `styles.css`, `app.js`, `recipes.js`, `assets/`, `sah/`), skipping `website/.git/` and `website/.devcapsule/` and preserving `site/checks/check.py` and `site/README.md`.
- Gate passed on `site/`: `/opt/playwright/venv/bin/python site/checks/check.py` verified desktop (`1440x920`) and mobile (`390x844`) with 0 HTTP/console/page errors, `<main>` rendered, and 0 horizontal overflow; `git diff --check` passed.
- Local preview server started on `http://0.0.0.0:8000/` serving `site/`.

## Planned Next Step

Review the local preview at `http://localhost:8000/`, decide whether to keep or remove `raoul-website.tar.gz`, and when ready integrate `ws-site-import/extract-tarball` into `main` with `git merge --no-ff`.

## Document Index

- [Intake decisions](intake-dispositions.md) — open when checking or recording intake decisions.

## Open Threads

- Confirm with product owner whether `raoul-website.tar.gz` should remain in the project root or be removed after verification.
- Confirm whether Google Fonts CDN `<link>` tags from the imported HTML should remain or be replaced with local fonts per `WORKFLOW-LOCAL.md` rule 3.
