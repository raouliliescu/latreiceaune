# website — Static Site

Plain semantic HTML5, modern CSS, and progressive-enhancement JavaScript with no
bundler or npm runtime dependencies.

## Preview Locally

From the repository root:

```bash
python3 -m http.server 8000 --bind 0.0.0.0 --directory proiecte/latreiceaune
```

Open `http://localhost:8000/` (inside DevCapsule:
`devcapsule host-open http://localhost:8000/`).

## Run Browser Checks

From the repository root:

```bash
/opt/playwright/venv/bin/python site/checks/check.py
```

Pass an explicit URL to check an already-running server. The check loads the
URL exactly as given, so it may name one page:

```bash
/opt/playwright/venv/bin/python site/checks/check.py http://127.0.0.1:8000/
```

## Layout

```text
proiecte/latreiceaune/
  index.html         semantic HTML5 entry page
  meniu.html         menu page
  reteta.html        recipes page
  homemade.html      homemade garden jars catalog page
  styles.css         design tokens (:root), responsive layout
  app.js             interactive UI script
  recipes.js         recipe data
  assets/            site images
site/
  checks/check.py    headless Chromium check across desktop and mobile viewports
```
