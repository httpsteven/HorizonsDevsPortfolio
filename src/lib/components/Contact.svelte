<script>
	import { site } from '$lib/content.js';

	const SCRIPT_ENDPOINT =
		'https://script.google.com/macros/s/AKfycbzRAqY8kH_9vF3l4eja0pzMBsgWwdyyqjVBIcAQSCVYOOkW-TLxSkhoUdKHRCJFB-UrQQ/exec';

	/** @type {'idle' | 'sending' | 'success' | 'error'} */
	let status = 'idle';

	async function handleSubmit(event) {
		const form = event.target;
		const data = new FormData(form);

		try {
			status = 'sending';
			const res = await fetch(SCRIPT_ENDPOINT, { method: 'POST', body: data });
			status = res.ok ? 'success' : 'error';
			if (res.ok) form.reset();
		} catch {
			status = 'error';
		}
	}

	const links = [
		{ label: 'Email', value: site.email, href: `mailto:${site.email}` },
		{ label: 'GitHub', value: '@httpsteven', href: site.github },
		{ label: 'LinkedIn', value: 'Steven Carrillo', href: site.linkedin }
	];
</script>

<div class="section">
	<p class="eyebrow">Contact</p>
	<h2 class="section-title">Say hello</h2>
	<p class="lede">
		Questions, ideas, or you just want to argue about switches — all welcome. I read everything.
	</p>

	<div class="grid">
		<form on:submit|preventDefault={handleSubmit}>
			<div class="field">
				<label for="name">Name</label>
				<input id="name" name="name" type="text" required autocomplete="name" />
			</div>

			<div class="field">
				<label for="email">Email</label>
				<input id="email" name="email" type="email" required autocomplete="email" />
			</div>

			<div class="field">
				<label for="message">Message</label>
				<textarea id="message" name="message" rows="5" required></textarea>
			</div>

			<button type="submit" disabled={status === 'sending'}>
				{status === 'sending' ? 'Sending…' : 'Send message'}
			</button>

			{#if status === 'success'}
				<p class="status ok" role="status">Sent. I'll get back to you.</p>
			{:else if status === 'error'}
				<p class="status bad" role="alert">
					That didn't go through. Email me directly at <a href="mailto:{site.email}">{site.email}</a
					>.
				</p>
			{/if}
		</form>

		<ul class="links">
			{#each links as link}
				<li>
					<a href={link.href} target="_blank" rel="noopener">
						<span class="link-label">{link.label}</span>
						<span class="link-value">{link.value}</span>
						<span class="link-arrow" aria-hidden="true">↗</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	.grid {
		display: grid;
		gap: var(--space-5);
		margin-top: var(--space-5);
	}

	.field {
		margin-bottom: var(--space-2);
	}

	label {
		display: block;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-faint);
		margin-bottom: 0.4rem;
	}

	input,
	textarea {
		width: 100%;
		padding: 0.85rem 1rem;
		font-family: inherit;
		font-size: var(--step-0);
		color: var(--text);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		transition:
			border-color 0.25s var(--ease),
			background-color 0.25s var(--ease);
	}

	input:focus,
	textarea:focus {
		outline: none;
		border-color: var(--accent);
		background: var(--surface-hover);
	}

	textarea {
		resize: vertical;
		min-height: 130px;
	}

	button {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: 0.9rem 1.9rem;
		margin-top: var(--space-1);
		background: var(--accent);
		color: var(--accent-contrast);
		border: none;
		border-radius: var(--radius-full);
		cursor: pointer;
		transition:
			background-color 0.25s var(--ease),
			transform 0.25s var(--ease);
	}

	button:hover:not(:disabled) {
		background: var(--accent-hover);
		transform: translateY(-2px);
	}

	button:disabled {
		opacity: 0.55;
		cursor: default;
	}

	.status {
		margin: var(--space-2) 0 0;
		font-size: var(--step--1);
	}

	.status.ok {
		color: var(--accent);
	}

	.status.bad {
		color: var(--text-muted);
	}

	.links {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: var(--space-1);
		align-self: start;
	}

	.links a {
		display: flex;
		align-items: baseline;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-3);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		text-decoration: none;
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			transform 0.3s var(--ease);
	}

	.links a:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
		transform: translateX(4px);
	}

	.link-label {
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-faint);
		width: 5.5rem;
		flex-shrink: 0;
	}

	.link-value {
		flex: 1;
		color: var(--text);
		word-break: break-word;
	}

	.link-arrow {
		color: var(--text-faint);
		transition: color 0.25s var(--ease);
	}

	.links a:hover .link-arrow,
	.links a:hover .link-value {
		color: var(--accent);
	}

	@media (min-width: 860px) {
		.grid {
			grid-template-columns: 1.15fr 0.85fr;
			gap: var(--space-5);
		}
	}
</style>
