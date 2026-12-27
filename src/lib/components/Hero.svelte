<script>
	import { onMount, onDestroy } from 'svelte';
	import { site, hats } from '$lib/content.js';

	let index = 0;
	let visible = true;
	let timer;

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		timer = setInterval(() => {
			visible = false;
			setTimeout(() => {
				index = (index + 1) % hats.length;
				visible = true;
			}, 320);
		}, 3600);
	});

	onDestroy(() => clearInterval(timer));

	function scrollToSection(id) {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

<div class="hero">
	<div class="hero-inner">
		<p class="status">
			<span class="dot"></span>
			{site.location} · Available to talk
		</p>

		<h1 class="wordmark">steven carrillo</h1>

		<div class="rotator" aria-live="polite">
			<span class="hat" class:visible>{hats[index]}</span>
		</div>

		<p class="tagline">{site.tagline}</p>

		<div class="actions">
			<button class="btn btn-primary" on:click={() => scrollToSection('now')}>
				What I'm working on
			</button>
			<button class="btn btn-ghost" on:click={() => scrollToSection('work')}> See the work </button>
		</div>
	</div>

	<button class="scroll-cue" on:click={() => scrollToSection('now')} aria-label="Scroll to content">
		<span class="cue-line"></span>
	</button>
</div>

<style>
	.hero {
		position: relative;
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-6) var(--space-3) var(--space-5);
	}

	.hero-inner {
		width: 100%;
		max-width: var(--container);
		animation: rise 0.9s var(--ease) both;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin: 0 0 var(--space-3);
	}

	.dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 0 var(--accent);
		animation: pulse 2.4s ease-out infinite;
	}

	@keyframes pulse {
		0% {
			box-shadow: 0 0 0 0 var(--accent-wash);
		}
		70% {
			box-shadow: 0 0 0 9px transparent;
		}
		100% {
			box-shadow: 0 0 0 0 transparent;
		}
	}

	.wordmark {
		font-family: var(--font-display);
		font-weight: 900;
		/* Scales from phone to ultrawide without a stack of breakpoints */
		font-size: clamp(3rem, 13vw, 11rem);
		letter-spacing: -0.05em;
		line-height: 0.85;
		margin: 0;
		color: var(--text);
	}

	.rotator {
		height: 2.4em;
		display: flex;
		align-items: center;
		margin-top: var(--space-2);
		font-family: var(--font-mono);
		font-size: clamp(0.85rem, 2.2vw, 1.4rem);
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.hat {
		opacity: 0;
		transform: translateY(8px);
		transition:
			opacity 0.32s var(--ease),
			transform 0.32s var(--ease);
	}

	.hat.visible {
		opacity: 1;
		transform: none;
	}

	.tagline {
		font-size: var(--step-1);
		line-height: 1.55;
		color: var(--text-muted);
		max-width: 54ch;
		margin: var(--space-2) 0 var(--space-4);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.btn {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		font-weight: 500;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: 0.95rem 1.8rem;
		border-radius: var(--radius-full);
		cursor: pointer;
		transition:
			background-color 0.25s var(--ease),
			border-color 0.25s var(--ease),
			transform 0.25s var(--ease);
	}

	.btn:hover {
		transform: translateY(-2px);
	}

	.btn-primary {
		background: var(--accent);
		color: var(--accent-contrast);
		border: 1px solid var(--accent);
	}

	.btn-primary:hover {
		background: var(--accent-hover);
		border-color: var(--accent-hover);
	}

	.btn-ghost {
		background: transparent;
		color: var(--text);
		border: 1px solid var(--border-strong);
	}

	.btn-ghost:hover {
		background: var(--surface-hover);
		border-color: var(--text-muted);
	}

	.scroll-cue {
		position: absolute;
		bottom: var(--space-4);
		left: 50%;
		transform: translateX(-50%);
		background: none;
		border: none;
		cursor: pointer;
		padding: var(--space-2);
	}

	.cue-line {
		display: block;
		width: 1px;
		height: 44px;
		background: linear-gradient(to bottom, transparent, var(--text-faint));
		animation: cue 2.4s ease-in-out infinite;
	}

	@keyframes cue {
		0%,
		100% {
			opacity: 0.3;
			transform: scaleY(0.7);
			transform-origin: top;
		}
		50% {
			opacity: 1;
			transform: scaleY(1);
			transform-origin: top;
		}
	}

	@media (max-width: 640px) {
		.actions {
			flex-direction: column;
			align-items: stretch;
		}

		.btn {
			text-align: center;
		}

		.scroll-cue {
			display: none;
		}
	}
</style>
