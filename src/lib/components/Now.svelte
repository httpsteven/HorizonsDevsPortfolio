<script>
	import { now } from '$lib/content.js';
</script>

<div class="section">
	<p class="eyebrow">Now</p>
	<h2 class="section-title">What I'm doing these days</h2>

	<p class="lede">{now.intro}</p>

	<ul class="items">
		{#each now.items as item, i}
			<li class="item">
				<span class="num">{String(i + 1).padStart(2, '0')}</span>
				<div>
					<h3>{item.label}</h3>
					<p>{item.body}</p>
				</div>
			</li>
		{/each}
	</ul>

	<p class="stamp">Last updated {now.asOf}</p>
</div>

<style>
	.items {
		list-style: none;
		padding: 0;
		margin: var(--space-5) 0 var(--space-4);
		display: grid;
		gap: var(--space-2);
	}

	.item {
		display: flex;
		gap: var(--space-3);
		padding: var(--space-3);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			transform 0.3s var(--ease);
	}

	.item:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
		transform: translateY(-2px);
	}

	.num {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		color: var(--accent);
		padding-top: 0.35rem;
		flex-shrink: 0;
	}

	.item h3 {
		font-size: var(--step-1);
		font-weight: 600;
		letter-spacing: -0.01em;
		margin-bottom: 0.35rem;
	}

	.item p {
		margin: 0;
		color: var(--text-muted);
		max-width: var(--measure);
	}

	.stamp {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		color: var(--text-faint);
		margin: 0;
	}

	@media (min-width: 720px) {
		.item {
			padding: var(--space-3) var(--space-4);
		}
	}
</style>
