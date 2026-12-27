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

Hostinger builds this automatically from GitHub — it detects SvelteKit, runs
`npm install` and `npm run build` on Node 22, and syncs `build/` into
`public_html`. No manual upload needed.

hPanel build settings:

| Field | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `build` |
| **Entry file** | **leave empty** |

**The entry file must be blank.** Set it to anything (hPanel may prefill
`svelte.config.js`) and Hostinger treats this as a server-side Node app, tries
to run that file as a server, and every request 503s — the process exits
immediately because the file only exports a config object. An empty entry file
tells Hostinger to publish the build as a static site.

Hostinger also requires the site to be fully prerendered, which is what
`src/routes/+layout.js` does.

`public_html` is overwritten on every deploy, so never edit files there by hand
— change the repo and redeploy. That includes `static/.htaccess`, which is
copied into the build root automatically and handles the 404 fallback, HTTPS
and `www` redirects, gzip, and caching (one year immutable for
`/_app/immutable/*`, revalidate-always for HTML).

To build and serve it yourself instead:

```bash
npm run build
python3 -m http.server 4173 --directory build
```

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
