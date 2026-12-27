/**
 * NOTE ON SCOPE — this hook does NOT run for the main page.
 *
 * The site is fully prerendered, and adapter-node serves prerendered HTML
 * straight from disk without going through `handle`. So this only applies to
 * dynamic responses: the error page, and any non-prerendered route added later.
 *
 * Things that therefore CANNOT live here:
 *   - www -> apex redirect: set this in Hostinger's domain settings.
 *     <link rel="canonical"> in src/app.html already covers the SEO side.
 *   - Headers on prerendered pages: src/app.html carries a referrer meta tag
 *     instead, which the browser honours without a header.
 *
 * Caching is not handled here either — adapter-node already serves
 * /_app/immutable with a one-year immutable cache.
 */

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const response = await resolve(event);

	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	return response;
}
