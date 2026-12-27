# stevencarrillo.net

Personal site — a single static page built with SvelteKit.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to **`build/`** — plain static HTML, CSS, JS and assets, no server
runtime required. Deploy by serving that directory (Hostinger, nginx, Netlify,
GitHub Pages, S3, anything).

### Deploying to Hostinger

Hostinger shared hosting serves static files from `public_html` and **does not
run a build step**, so don't point its Git integration at this repo — it would
deploy the source, not the site.

Build locally, then upload the **contents** of `build/` into `public_html`
(File Manager or FTP), including the hidden `.htaccess`:

```bash
npm run build
```

`static/.htaccess` is copied into the build root automatically. It handles the
404 fallback, forces HTTPS, redirects `www` to the apex domain, enables gzip,
and sets caching — one year immutable for `/_app/immutable/*`, revalidate-always
for HTML so a deploy takes effect immediately.

Preview the production build locally:

```bash
npm run preview
```

Or serve the built files exactly as a static host would:

```bash
python3 -m http.server 4173 --directory build
```

### How the static build is configured

- `src/routes/+layout.js` sets `prerender = true`. **Page options only work in
  `+layout.js` / `+page.js`** — SvelteKit ignores `export const prerender` in
  `.svelte` files, which is how this site previously shipped as an empty SPA
  shell with no content in `index.html`.
- `svelte.config.js` uses `@sveltejs/adapter-static` with `strict: true`, so the
  build fails loudly if a route ever stops being prerenderable instead of
  silently producing an empty page.
- `404.html` is emitted as the fallback for unknown paths. It also acts as the
  SPA fallback on hosts that serve it that way.

Sanity check that a build really is prerendered:

```bash
grep -c "Things I've built" build/index.html
```

## Editing content

All copy lives in `src/lib/content.js` — role, tagline, the "Now" section,
about text, experience timeline, and projects. Components read from it, so
updating the site is a one-file change.

Project screenshots are picked up automatically from `src/lib/assets/` by
filename prefix (`lumiaura*`, `infiltr8*`, `jeopardy*`).
