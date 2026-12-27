<script>
	import { experience } from '$lib/content.js';
</script>

<div class="section">
	<p class="eyebrow">Experience</p>
	<h2 class="section-title">Where I've been</h2>

	<ol class="timeline">
		{#each experience as role}
			<li class="entry">
				<div class="when">{role.period}</div>
				<div class="what">
					<h3>{role.title}</h3>
					<p class="org">{role.org}</p>
					<ul class="points">
						{#each role.points as point}
							<li>{point}</li>
						{/each}
					</ul>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	.timeline {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: var(--space-2);
	}

	.entry {
		display: grid;
		gap: var(--space-1);
		padding: var(--space-3);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease);
	}

	.entry:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
	}

	.when {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.04em;
		color: var(--text-faint);
		padding-top: 0.3rem;
	}

	.what h3 {
		font-size: var(--step-2);
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	.org {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		color: var(--accent);
		margin: 0.3rem 0 var(--space-2);
	}

	.points {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.6rem;
		max-width: var(--measure);
	}

	.points li {
		position: relative;
		padding-left: 1.3rem;
		color: var(--text-muted);
		line-height: 1.6;
	}

	.points li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.7em;
		width: 6px;
		height: 1px;
		background: var(--accent);
	}

	@media (min-width: 800px) {
		.entry {
			grid-template-columns: 12rem 1fr;
			gap: var(--space-3);
			padding: var(--space-4);
		}
	}
</style>
