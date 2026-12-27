<script>
	import '../app.css';
	import Backdrop from '$lib/components/Backdrop.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import CharacterScroller from '$lib/components/CharacterScroller.svelte';
	import { theme } from '$lib/stores/themeStore';
	import { gameOpen, closeGame } from '$lib/stores/gameStore';

	// Page options (prerender/ssr/csr) live in +layout.js — SvelteKit ignores them here.

	// Kept out of the initial bundle — most visitors never open the game.
	let GameModal = null;

	$: if ($gameOpen && !GameModal) {
		import('$lib/components/GameModal.svelte').then((mod) => {
			GameModal = mod.default;
		});
	}
</script>

<svelte:head>
	<meta name="theme-color" content={$theme === 'light' ? '#f2f1ec' : '#0a0a0a'} />
</svelte:head>

<Backdrop />
<Navbar />

<a class="skip" href="#main">Skip to content</a>

<main id="main">
	<slot />
</main>

<Footer />

<CharacterScroller />

{#if $gameOpen && GameModal}
	<svelte:component this={GameModal} on:close={closeGame} />
{/if}

<style>
	.skip {
		position: absolute;
		left: -9999px;
		top: 0;
		z-index: 2000;
		padding: 0.75rem 1.25rem;
		border-radius: var(--radius);
		background: var(--accent);
		color: var(--accent-contrast);
		font-family: var(--font-mono);
		font-size: var(--step--1);
		text-decoration: none;
	}

	.skip:focus {
		left: var(--space-2);
		top: var(--space-2);
	}
</style>
