/**
 * Page options must live in +layout.js / +page.js — SvelteKit does not read
 * them from .svelte files, so the `export const prerender` that used to sit in
 * the components was silently doing nothing and the site shipped as an empty
 * SPA shell.
 *
 * The site is a single static page, so everything is prerendered to HTML at
 * build time and hydrated afterwards.
 */
export const prerender = true;
export const ssr = true;
export const csr = true;
export const trailingSlash = 'ignore';
