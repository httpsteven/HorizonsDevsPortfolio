import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Theme is applied as `data-theme` on <html>, and mirrored to localStorage.
 * The initial value is also resolved by an inline script in app.html so the
 * page paints in the right theme immediately (no flash on load).
 */
const getInitialTheme = () => {
	if (!browser) return 'dark';

	const stored = localStorage.getItem('theme');
	if (stored === 'light' || stored === 'dark') return stored;

	// No stored choice — follow the OS.
	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

export const theme = writable(getInitialTheme());

theme.subscribe((value) => {
	if (!browser || !value) return;
	localStorage.setItem('theme', value);
	document.documentElement.setAttribute('data-theme', value);
});

export function toggleTheme() {
	theme.update((current) => (current === 'light' ? 'dark' : 'light'));
}
