<script>
	import { theme, toggleTheme } from '../stores/themeStore';

	$: isDark = $theme === 'dark';
</script>

<button
	class="toggle"
	on:click={toggleTheme}
	aria-label="Switch to {isDark ? 'light' : 'dark'} theme"
	title="Switch to {isDark ? 'light' : 'dark'} theme"
>
	{#if isDark}
		<!-- Sun -->
		<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
			<circle cx="12" cy="12" r="4.5" fill="currentColor" />
			<g stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
				<path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4" />
				<path d="M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M19.2 4.8l-1.7 1.7M6.5 17.5l-1.7 1.7" />
			</g>
		</svg>
	{:else}
		<!-- Moon -->
		<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
			<path
				fill="currentColor"
				d="M20.5 14.4A8.6 8.6 0 019.6 3.5a8.7 8.7 0 102.6 17 8.7 8.7 0 008.3-6.1z"
			/>
		</svg>
	{/if}
</button>

<style>
	.toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		/* 44px touch minimum; the ring itself stays visually 36px via padding */
		width: 44px;
		height: 44px;
		background: none;
		border: 1px solid var(--border);
		border-radius: var(--radius-full);
		color: var(--text-muted);
		cursor: pointer;
		transition:
			color 0.25s var(--ease),
			border-color 0.25s var(--ease),
			transform 0.4s var(--ease);
	}

	.toggle:hover {
		color: var(--accent);
		border-color: var(--accent);
		transform: rotate(25deg);
	}
</style>
