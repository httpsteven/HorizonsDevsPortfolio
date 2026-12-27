<script>
	import { projects } from '$lib/content.js';

	/*
	 * Assets are resolved by glob rather than named imports so filename casing
	 * can't break a case-sensitive build, and adding a screenshot to
	 * src/lib/assets/ is enough to make it show up.
	 */
	const imageFiles = import.meta.glob('../assets/*.webp', {
		eager: true,
		query: '?url',
		import: 'default'
	});
	const videoFiles = import.meta.glob('../assets/*.mp4', {
		eager: true,
		query: '?url',
		import: 'default'
	});

	const basename = (path) => path.split('/').pop() ?? '';

	/** Sorts so foo9 comes before foo10. */
	const natural = (a, b) => basename(a).localeCompare(basename(b), undefined, { numeric: true });

	function mediaFor(prefix, type) {
		const files = type === 'video' ? videoFiles : imageFiles;
		return Object.keys(files)
			.filter((path) => basename(path).toLowerCase().startsWith(prefix))
			.sort(natural)
			.map((path) => ({ type, src: files[path] }));
	}

	const mediaBySlug = {
		homelab: mediaFor('homelab', 'image'),
		deskpanel: mediaFor('deskpanel', 'image'),
		lumiaura: mediaFor('lumiaura', 'image'),
		infiltr8: mediaFor('infiltr8', 'video'),
		jeopardy: mediaFor('jeopardy', 'image')
	};

	let active = null;
	let mediaIndex = 0;
	let dialog;
	let lastFocused;

	$: media = active ? (mediaBySlug[active.slug] ?? []) : [];

	function open(project) {
		lastFocused = document.activeElement;
		active = project;
		mediaIndex = 0;
		document.body.style.overflow = 'hidden';
		// Move focus into the dialog once it exists
		setTimeout(() => dialog?.focus(), 0);
	}

	function close() {
		active = null;
		document.body.style.overflow = '';
		lastFocused?.focus?.();
	}

	function step(delta) {
		if (!media.length) return;
		mediaIndex = (mediaIndex + delta + media.length) % media.length;
	}

	function onKeydown(event) {
		if (!active) return;
		if (event.key === 'Escape') close();
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:window on:keydown={onKeydown} />

<div class="section">
	<p class="eyebrow">Work</p>
	<h2 class="section-title">Things I've built</h2>

	<ul class="list">
		{#each projects as project}
			<li>
				<button class="row" on:click={() => open(project)}>
					<div class="row-main">
						<div class="row-head">
							<h3>{project.title}</h3>
							<span class="meta">{project.year} · {project.status}</span>
						</div>
						<p class="row-tagline">{project.tagline}</p>
						<p class="row-desc">{project.description}</p>
						<div class="tags">
							{#each project.tech.slice(0, 4) as tech}
								<span class="tag">{tech}</span>
							{/each}
							{#if project.tech.length > 4}
								<span class="tag tag-more">+{project.tech.length - 4}</span>
							{/if}
						</div>
					</div>
					<span class="arrow" aria-hidden="true">→</span>
				</button>
			</li>
		{/each}
	</ul>
</div>

{#if active}
	<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
	<div class="overlay" on:click={close} role="presentation">
		<div
			class="panel"
			role="dialog"
			aria-modal="true"
			aria-label={active.title}
			tabindex="-1"
			bind:this={dialog}
			on:click|stopPropagation
		>
			<header class="panel-head">
				<div>
					<h3>{active.title}</h3>
					<span class="meta">{active.year} · {active.status}</span>
				</div>
				<button class="close" on:click={close} aria-label="Close">✕</button>
			</header>

			{#if media.length}
				<div class="viewer">
					{#if media[mediaIndex].type === 'image'}
						<img src={media[mediaIndex].src} alt="{active.title} screenshot {mediaIndex + 1}" />
					{:else}
						<!-- svelte-ignore a11y-media-has-caption -->
						<video src={media[mediaIndex].src} controls autoplay muted loop></video>
					{/if}

					{#if media.length > 1}
						<button class="nav prev" on:click={() => step(-1)} aria-label="Previous">‹</button>
						<button class="nav next" on:click={() => step(1)} aria-label="Next">›</button>
						<span class="counter">{mediaIndex + 1} / {media.length}</span>
					{/if}
				</div>
			{/if}

			<div class="panel-body">
				<section>
					<h4>Overview</h4>
					<p>{active.overview}</p>
				</section>

				<section>
					<h4>Built with</h4>
					<div class="tags">
						{#each active.tech as tech}
							<span class="tag">{tech}</span>
						{/each}
					</div>
				</section>

				<section>
					<h4>Features</h4>
					<ul class="features">
						{#each active.features as feature}
							<li>{feature}</li>
						{/each}
					</ul>
				</section>

				<section>
					<h4>What was hard</h4>
					<p>{active.challenges}</p>
				</section>

				<section>
					<h4>My role</h4>
					<p>{active.role}</p>
				</section>

				{#if active.link}
					<a class="visit" href={active.link} target="_blank" rel="noopener">
						Visit {active.title} ↗
					</a>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: var(--space-2);
	}

	.row {
		width: 100%;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-3);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		text-align: left;
		color: inherit;
		font: inherit;
		cursor: pointer;
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			transform 0.3s var(--ease);
	}

	.row:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
		transform: translateY(-3px);
	}

	.row-main {
		flex: 1;
		min-width: 0;
	}

	.row-head {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.row-head h3 {
		font-size: var(--step-2);
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	.meta {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		color: var(--text-faint);
	}

	.row-tagline {
		margin: 0.5rem 0 0;
		color: var(--accent);
		font-size: var(--step-0);
	}

	.row-desc {
		margin: 0.5rem 0 0;
		color: var(--text-muted);
		max-width: var(--measure);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: var(--space-2);
	}

	.tag {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
		padding: 0.3rem 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-full);
		color: var(--text-muted);
	}

	.tag-more {
		color: var(--text-faint);
	}

	.arrow {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 40px;
		height: 40px;
		border-radius: var(--radius-full);
		border: 1px solid var(--border);
		font-size: 1.1rem;
		color: var(--text-faint);
		transition:
			transform 0.3s var(--ease),
			color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			background-color 0.3s var(--ease);
	}

	.row:hover .arrow {
		transform: translateX(4px);
		color: var(--accent-contrast);
		background: var(--accent);
		border-color: var(--accent);
	}

	/* --- Modal --- */

	.overlay {
		position: fixed;
		inset: 0;
		z-index: 1100;
		background: rgba(0, 0, 0, 0.72);
		backdrop-filter: blur(6px);
		display: flex;
		align-items: flex-start;
		justify-content: center;
		padding: var(--space-3);
		overflow-y: auto;
		animation: fade 0.2s var(--ease);
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	.panel {
		background: var(--bg);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		width: min(880px, 100%);
		margin: auto;
		animation: lift 0.28s var(--ease);
	}

	@keyframes lift {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.panel-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-3);
		border-bottom: 1px solid var(--border);
		position: sticky;
		top: 0;
		background: var(--bg);
		border-radius: var(--radius-lg) var(--radius-lg) 0 0;
		z-index: 2;
	}

	.panel-head h3 {
		font-size: var(--step-2);
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	.close {
		background: none;
		border: 1px solid var(--border);
		border-radius: var(--radius-full);
		color: var(--text-muted);
		width: 36px;
		height: 36px;
		flex-shrink: 0;
		cursor: pointer;
		transition:
			color 0.2s var(--ease),
			border-color 0.2s var(--ease);
	}

	.close:hover {
		color: var(--accent);
		border-color: var(--accent);
	}

	.viewer {
		position: relative;
		background: var(--surface);
		border-bottom: 1px solid var(--border);
	}

	.viewer img,
	.viewer video {
		display: block;
		width: 100%;
		max-height: 52vh;
		object-fit: contain;
	}

	.panel-body section {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: var(--space-3);
	}

	.nav {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 40px;
		height: 40px;
		border: 1px solid var(--border);
		border-radius: 50%;
		background: rgba(10, 10, 10, 0.7);
		color: #fff;
		font-size: 1.4rem;
		line-height: 1;
		cursor: pointer;
		transition: background-color 0.2s var(--ease);
	}

	.nav:hover {
		background: var(--accent);
		border-color: var(--accent);
	}

	.prev {
		left: var(--space-2);
	}

	.next {
		right: var(--space-2);
	}

	.counter {
		position: absolute;
		bottom: var(--space-2);
		right: var(--space-2);
		font-family: var(--font-mono);
		font-size: var(--step--1);
		padding: 0.25rem 0.7rem;
		border-radius: var(--radius-full);
		background: rgba(10, 10, 10, 0.7);
		color: #fff;
	}

	.panel-body {
		padding: var(--space-3);
		display: grid;
		gap: var(--space-3);
	}

	.panel-body h4 {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 0.6rem;
	}

	.panel-body p {
		margin: 0;
		color: var(--text-muted);
		line-height: 1.7;
	}

	.features {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.5rem;
	}

	.features li {
		position: relative;
		padding-left: 1.3rem;
		color: var(--text-muted);
	}

	.features li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.65em;
		width: 6px;
		height: 1px;
		background: var(--accent);
	}

	.visit {
		justify-self: start;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		text-decoration: none;
		padding: 0.85rem 1.6rem;
		border-radius: var(--radius-full);
		background: var(--accent);
		color: var(--accent-contrast);
		transition: background-color 0.25s var(--ease);
	}

	.visit:hover {
		background: var(--accent-hover);
	}

	@media (min-width: 720px) {
		.row {
			padding: var(--space-4) var(--space-3);
		}

		.panel-head,
		.panel-body {
			padding: var(--space-4);
		}
	}
</style>
