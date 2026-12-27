<script>
	import { site } from '$lib/content.js';
	import { openGame } from '../stores/gameStore';

	const year = new Date().getFullYear();
</script>

<footer>
	<div class="inner">
		<p class="sig">
			<span class="name">{site.name}</span>
			<span class="dim">{site.role} · {site.location}</span>
		</p>

		<ul class="social">
			<li><a href="mailto:{site.email}">Email</a></li>
			<li><a href={site.github} target="_blank" rel="noopener">GitHub</a></li>
			<li><a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
		</ul>

		<p class="colophon">
			© {year} · Built with SvelteKit ·
			<span class="cursor-hint">the little guy follows your cursor —</span>
			<button class="play" on:click={openGame}>play his game</button>
		</p>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--border);
		margin-top: var(--space-5);
		/* Clearance so the character canvas never sits on top of the text */
		padding-bottom: var(--space-6);
	}

	.inner {
		max-width: var(--container);
		margin: 0 auto;
		padding: var(--space-4) var(--space-3) var(--space-3);
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-3);
	}

	.sig {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: var(--step-1);
		letter-spacing: -0.02em;
	}

	.dim {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		color: var(--text-faint);
	}

	.social {
		display: flex;
		gap: var(--space-3);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.social a {
		display: inline-flex;
		align-items: center;
		/* 44px minimum touch target */
		min-height: 44px;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		text-decoration: none;
		transition: color 0.25s var(--ease);
	}

	.social a:hover {
		color: var(--accent);
	}

	.colophon {
		flex-basis: 100%;
		margin: 0;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		color: var(--text-faint);
	}

	.play {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font: inherit;
		background: none;
		border: none;
		padding: 0;
		color: var(--accent);
		cursor: pointer;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.play:hover {
		color: var(--accent-hover);
	}

	/* The cursor-follower only exists on hover-capable pointers. */
	@media (hover: none) {
		.cursor-hint {
			display: none;
		}
	}
</style>
