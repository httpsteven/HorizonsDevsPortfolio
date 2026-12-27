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

Output goes to **`build/`**: a Node server (`build/index.js`) plus the
prerendered HTML and assets it serves. Start it with `npm start`.

### Deploying to Hostinger

Hostinger builds this from GitHub automatically: it detects SvelteKit, runs
`npm install` and `npm run build` on Node 22, and boots `build/index.js`.

hPanel build settings:

| Field | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `build` |
| Entry file | `build/index.js` |

**This uses `@sveltejs/adapter-node`, not `adapter-static`.** Hostinger
provisions the project as a Node application and generates a wrapper that
imports `build/index.js`. `adapter-static` emits no JS entry point, so every
request failed with `ERR_MODULE_NOT_FOUND` and the domain returned 503.

The site is still fully prerendered — `src/routes/+layout.js` sets
`prerender = true`, so the Node server serves prebuilt HTML off disk rather
than rendering per request.

Two consequences worth knowing:

- **No `.htaccess`.** Apache is not in front any more, so caching, compression
  and redirects come from the Node server instead. adapter-node already serves
  `/_app/immutable` with a one-year immutable cache, and `precompress: true`
  builds `.br`/`.gz` alongside each asset.
- **`src/hooks.server.js` does not run for the main page.** Prerendered HTML
  bypasses `handle`, so the hook only covers dynamic responses. Set the
  www-to-apex redirect in Hostinger's domain settings; `src/app.html` carries
  the canonical link and referrer meta tag for the prerendered pages.

`public_html` is overwritten on every deploy, so never edit files there by
hand — change the repo and redeploy.

Run the production server locally exactly as Hostinger does:

```bash
npm run build
npm start          # node build/index.js, listens on $PORT (default 3000)
```

## Editing content

All copy lives in `src/lib/content.js` — role, tagline, the "Now" section,
about text, experience timeline, and projects. Components read from it, so
updating the site is a one-file change.

Project screenshots are picked up automatically from `src/lib/assets/` by
filename prefix (`homelab*`, `deskpanel*`, `lumiaura*`, `infiltr8*`,
`jeopardy*`).
