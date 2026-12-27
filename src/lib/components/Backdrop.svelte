<!--
	Fixed page backdrop: a faint engineering grid, two slow ember glows in the
	brand accent, and a grain overlay. Purely decorative — no pointer events,
	hidden from assistive tech, and it holds still for reduced-motion users.
-->
<div class="backdrop" aria-hidden="true">
	<div class="grid"></div>
	<div class="glow glow-1"></div>
	<div class="glow glow-2"></div>
	<div class="grain"></div>
</div>

<style>
	.backdrop {
		position: fixed;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
		background: var(--bg);
		transition: background-color 0.4s var(--ease);
	}

	/* A dot matrix rather than a ruled grid — texture without square cells. */
	.grid {
		position: absolute;
		inset: -1px;
		background-image: radial-gradient(circle at center, var(--grid-line) 1.4px, transparent 1.6px);
		background-size: 46px 46px;
		/* Fade it out toward the edges so it reads as texture, not a table */
		mask-image: radial-gradient(ellipse 90% 70% at 50% 35%, #000 30%, transparent 100%);
	}

	.glow {
		position: absolute;
		border-radius: 50%;
		filter: blur(120px);
		will-change: transform;
	}

	.glow-1 {
		width: 55vw;
		height: 55vw;
		min-width: 380px;
		min-height: 380px;
		top: -18vh;
		left: -12vw;
		background: var(--glow-1);
		animation: drift-1 34s ease-in-out infinite;
	}

	.glow-2 {
		width: 45vw;
		height: 45vw;
		min-width: 320px;
		min-height: 320px;
		bottom: -22vh;
		right: -10vw;
		background: var(--glow-2);
		animation: drift-2 44s ease-in-out infinite;
	}

	@keyframes drift-1 {
		0%,
		100% {
			transform: translate(0, 0) scale(1);
		}
		50% {
			transform: translate(12vw, 10vh) scale(1.12);
		}
	}

	@keyframes drift-2 {
		0%,
		100% {
			transform: translate(0, 0) scale(1);
		}
		50% {
			transform: translate(-10vw, -8vh) scale(0.9);
		}
	}

	.grain {
		position: absolute;
		inset: 0;
		opacity: 0.035;
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
	}

	@media (prefers-reduced-motion: reduce) {
		.glow {
			animation: none;
		}
	}
</style>
