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

Workstream registered on `ws-site-import/extract-tarball` forked from the initial `main` baseline. Ready to extract website files from `raoul-website.tar.gz` (`website/`) into `site/` while preserving `site/checks/check.py` and `site/README.md`.

## Planned Next Step

Extract the website files from `raoul-website.tar.gz` into `site/`, run `/opt/playwright/venv/bin/python site/checks/check.py` and `git diff --check`, then start the local preview server on port `8000`.

## Document Index

- [Intake decisions](intake-dispositions.md) — open when checking or recording intake decisions.

## Open Threads

- Confirm with product owner whether `raoul-website.tar.gz` should remain in the project root or be removed after verification.
- Confirm whether Google Fonts CDN `<link>` tags from the imported HTML should remain or be replaced with local fonts per `WORKFLOW-LOCAL.md` rule 3.
