import adapter from '@sveltejs/adapter-static';
import preprocess from 'svelte-preprocess';

/** @type {import('@sveltejs/kit').Config} */
export default {
	kit: {
		adapter: adapter({
			// Static HTML + assets both land in ./build
			pages: 'build',
			assets: 'build',
			// Everything is prerendered, so this is only for unknown paths.
			// Naming it 404.html avoids colliding with the prerendered index.html
			// and doubles as the SPA fallback on hosts that serve it that way.
			fallback: '404.html',
			precompress: false,
			// Fail the build if a route ever stops being prerenderable, instead of
			// silently shipping an empty shell.
			strict: true
		}),
		prerender: {
			handleMissingId: 'warn'
		}
	},
	preprocess: preprocess()
};
