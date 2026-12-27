<script>
	import { about } from '$lib/content.js';
</script>

<div class="section">
	<p class="eyebrow">About</p>
	<h2 class="section-title">How I got here</h2>

	<div class="prose">
		{#each about.paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	<dl class="facts">
		{#each about.facts as fact}
			<div class="fact">
				<dt>{fact.label}</dt>
				<dd>{fact.value}</dd>
			</div>
		{/each}
	</dl>
</div>

<style>
	.prose {
		max-width: var(--measure);
	}

	.prose p {
		font-size: var(--step-0);
		line-height: 1.75;
		color: var(--text-muted);
		margin: 0 0 var(--space-3);
	}

	/* First paragraph carries a little more weight, like a lede */
	.prose p:first-child {
		font-size: var(--step-1);
		line-height: 1.6;
		color: var(--text);
	}

	.facts {
		margin: var(--space-5) 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: var(--space-3);
	}

	.fact {
		padding: var(--space-2) var(--space-3);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			transform 0.3s var(--ease);
	}

	.fact:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
		transform: translateY(-2px);
	}

	.fact dt {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-faint);
		margin-bottom: 0.3rem;
	}

	.fact dd {
		margin: 0;
		color: var(--text);
		line-height: 1.5;
	}
</style>
