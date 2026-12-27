import { writable } from 'svelte/store';

/**
 * Whether the mini game is open.
 *
 * The game used to be reachable only by clicking the cursor-following
 * character, which meant it did not exist at all on touch devices. Keeping the
 * state here lets anything open it — the character on desktop, a footer button
 * everywhere else.
 */
export const gameOpen = writable(false);

export function openGame() {
	gameOpen.set(true);
}

export function closeGame() {
	gameOpen.set(false);
}
