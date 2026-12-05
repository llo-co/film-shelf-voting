# Film Shelf · First impressions

The public voting webpage for Film Shelf: one selected photograph at a time, with Hot, Not and Skip responses. The illustrated sample runs entirely in the visitor's browser.

This repository contains **webpage code only**. No photographs, votes, private catalog data, studio keys or server credentials belong here. Shared JPEG copies and voting data stay in the separate Supabase service. The public API address in `config.js` is not a credential.

## Hosting

Enable GitHub Pages from **main / (root)**. The five static assets are already built; no package installation or build service is needed. `.nojekyll` disables Jekyll processing. Relative assets and query routes work under the repository's Pages subpath:

- `?demo` opens the illustrated practice gallery without contacting Supabase.
- `?studio` opens the private workspace and requires the owner's studio key.
- `?gallery=<id>` opens a published voting gallery without an account.

The backend must be deployed separately before real galleries, studio access or voting work. Never put a Supabase service key or studio key in this repository, GitHub Pages, a query string or browser configuration. Publishing a sharing pack still requires the owner's explicit review and consent.

## Updating the webpage

The frontend is generated from Film Shelf's `sharing/public/` sources using `sharing/build.mjs` and the public voting-function URL. Copy only `index.html`, `app.js`, `style.css`, `config.js` and `.nojekyll` from its `sharing/dist/` output; do not copy the offline catalog, backend, local preview state or sharing packs. Update through a pull request.

## Checks

Use Node 24 and run `node scripts/check.mjs`. The check validates JavaScript syntax, the publishable file allowlist, public API configuration and restricted page network policy. There are no dependencies or pre-commit hooks.
