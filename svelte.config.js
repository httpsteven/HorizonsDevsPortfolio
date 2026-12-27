import adapter from '@sveltejs/adapter-node';
import preprocess from 'svelte-preprocess';

/** @type {import('@sveltejs/kit').Config} */
export default {
	kit: {
		/*
		 * adapter-node, not adapter-static: Hostinger provisions this as a Node
		 * app and boots build/index.js. adapter-static emits no JS entry point,
		 * so every request died with ERR_MODULE_NOT_FOUND.
		 *
		 * The site is still fully prerendered (see src/routes/+layout.js) — the
		 * Node server just serves that prebuilt HTML rather than rendering it
		 * per request.
		 */
		adapter: adapter({
			out: 'build',
			// Apache's mod_deflate no longer sits in front, so precompress the
			// assets at build time and let the Node server serve .br/.gz.
			precompress: true
		}),
		prerender: {
			handleMissingId: 'warn'
		}
	},
	preprocess: preprocess()
};
