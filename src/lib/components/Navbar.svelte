<script>
	import { onMount } from 'svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	const sections = [
		{ id: 'now', label: 'Now' },
		{ id: 'work', label: 'Work' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'about', label: 'About' },
		{ id: 'contact', label: 'Contact' }
	];

	let scrolled = false;
	let menuOpen = false;
	let activeId = '';

	function go(id) {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		menuOpen = false;
	}

	function toTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
		menuOpen = false;
	}

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 24);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });

		// Highlight whichever section currently owns the upper part of the viewport
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) activeId = entry.target.id;
				}
			},
			{ rootMargin: '-20% 0px -70% 0px' }
		);

		for (const { id } of sections) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}

		return () => {
			window.removeEventListener('scroll', onScroll);
			observer.disconnect();
		};
	});
</script>

<svelte:window on:keydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<header class="nav" class:scrolled>
	<nav class="inner">
		<button class="mark" on:click={toTop} aria-label="Back to top">
			<svg viewBox="0 0 445 321" width="40" height="29" aria-hidden="true">
				<path
					fill="currentColor"
					d="M153.396 0C170.698 0 187.813 1.96875 204.729 5.89583C221.646 9.82813 234.229 13.7604 242.479 17.6875L254.875 23.5833L220.667 92.0208C197.068 79.4375 174.646 73.1458 153.396 73.1458C141.604 73.1458 133.25 74.4271 128.333 76.9792C123.417 79.5365 120.958 84.3542 120.958 91.4375C120.958 93.0104 121.151 94.5833 121.542 96.1667C121.927 97.7396 122.714 99.2083 123.896 100.583C125.073 101.958 126.156 103.141 127.146 104.125C128.13 105.115 129.802 106.198 132.167 107.375C134.526 108.557 136.396 109.448 137.771 110.042C139.146 110.625 141.401 111.51 144.542 112.688C147.693 113.854 150.052 114.74 151.625 115.333C153.208 115.917 155.865 116.802 159.604 117.979C163.339 119.161 166.188 119.953 168.146 120.354C180.339 123.896 190.958 127.833 200 132.167C209.052 136.49 218.594 142.385 228.625 149.854C238.651 157.328 246.417 166.766 251.917 178.167C257.427 189.573 260.188 202.552 260.188 217.104C260.188 285.938 212.396 320.354 116.813 320.354C95.1875 320.354 74.6354 317.01 55.1667 310.333C35.6927 303.641 21.6302 296.953 12.9792 290.271L0 279.646L42.4792 208.25C45.6302 211 49.7604 214.245 54.875 217.979C59.9844 221.719 69.2292 226.833 82.6042 233.333C95.9792 239.823 107.583 243.063 117.417 243.063C139.042 243.063 149.854 235.786 149.854 221.229C149.854 214.552 147.094 209.344 141.583 205.604C136.083 201.87 126.74 197.641 113.563 192.917C100.396 188.198 90.0729 183.87 82.6042 179.938C63.7292 170.104 48.7813 158.995 37.7708 146.604C26.7552 134.219 21.25 117.792 21.25 97.3333C21.25 66.6563 33.1458 42.7656 56.9375 25.6667C80.7292 8.55729 112.88 0 153.396 0Z"
				/>
				<path
					fill="currentColor"
					d="M358.031 85.5417C338.364 85.5417 321.447 92.8229 307.281 107.375C293.124 121.917 286.051 139.417 286.051 159.875C286.051 180.724 293.124 198.427 307.281 212.979C321.447 227.536 338.364 234.813 358.031 234.813C367.473 234.813 376.426 233.635 384.885 231.271C393.343 228.911 399.536 226.552 403.468 224.188L408.781 220.646L444.176 293.208C441.426 295.182 437.593 297.641 432.676 300.583C427.76 303.531 416.541 307.557 399.031 312.667C381.531 317.792 362.749 320.354 342.697 320.354C298.249 320.354 259.208 304.724 225.572 273.458C191.947 242.182 175.135 204.719 175.135 161.063C175.135 117.01 191.947 79.1563 225.572 47.5C259.208 15.8333 298.249 0 342.697 0C362.749 0 381.239 2.36458 398.156 7.08333C415.072 11.7917 427.062 16.5104 434.135 21.2292L444.176 28.3125L408.781 99.6875C395.791 90.2604 378.874 85.5417 358.031 85.5417Z"
				/>
			</svg>
		</button>

		<ul class="links" class:open={menuOpen}>
			{#each sections as section}
				<li>
					<button
						class="link"
						class:active={activeId === section.id}
						on:click={() => go(section.id)}
					>
						{section.label}
					</button>
				</li>
			{/each}
			<li class="toggle-slot"><ThemeToggle /></li>
		</ul>

		<button
			class="burger"
			class:open={menuOpen}
			on:click={() => (menuOpen = !menuOpen)}
			aria-label="Toggle menu"
			aria-expanded={menuOpen}
		>
			<span></span>
			<span></span>
		</button>
	</nav>
</header>

<style>
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			backdrop-filter 0.3s var(--ease);
		border-bottom: 1px solid transparent;
	}

	.nav.scrolled {
		background: color-mix(in srgb, var(--bg) 82%, transparent);
		backdrop-filter: blur(14px);
		border-bottom-color: var(--border);
	}

	.inner {
		max-width: var(--container);
		margin: 0 auto;
		padding: var(--space-2) var(--space-3);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
	}

	.mark {
		background: none;
		border: none;
		/* Keeps the logo hit area at the 44px touch minimum */
		padding: 0.5rem 0.35rem;
		margin-left: -0.35rem;
		color: var(--text);
		cursor: pointer;
		display: flex;
		align-items: center;
		min-height: 44px;
		transition:
			color 0.25s var(--ease),
			transform 0.25s var(--ease);
	}

	.mark:hover {
		color: var(--accent);
		transform: scale(1.05);
	}

	.links {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.link {
		background: none;
		border: none;
		cursor: pointer;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding: 0.5rem 0.9rem;
		border-radius: var(--radius-full);
		transition:
			color 0.25s var(--ease),
			background-color 0.25s var(--ease);
	}

	.link:hover {
		color: var(--text);
		background: var(--surface-hover);
	}

	.link.active {
		color: var(--accent);
	}

	.toggle-slot {
		display: flex;
		margin-left: var(--space-1);
	}

	.burger {
		display: none;
		flex-direction: column;
		justify-content: center;
		gap: 6px;
		width: 44px;
		height: 44px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
	}

	.burger span {
		display: block;
		width: 22px;
		height: 1.5px;
		background: var(--text);
		margin-inline: auto;
		transition: transform 0.3s var(--ease);
	}

	.burger.open span:first-child {
		transform: translateY(3.75px) rotate(45deg);
	}

	.burger.open span:last-child {
		transform: translateY(-3.75px) rotate(-45deg);
	}

	@media (max-width: 720px) {
		.burger {
			display: flex;
		}

		.links {
			position: absolute;
			top: 100%;
			right: var(--space-3);
			left: var(--space-3);
			flex-direction: column;
			align-items: stretch;
			gap: 0;
			padding: var(--space-1);
			background: var(--bg);
			border: 1px solid var(--border);
			border-radius: var(--radius-lg);
			opacity: 0;
			transform: translateY(-8px);
			pointer-events: none;
			transition:
				opacity 0.25s var(--ease),
				transform 0.25s var(--ease);
		}

		.links.open {
			opacity: 1;
			transform: none;
			pointer-events: auto;
		}

		.link {
			width: 100%;
			text-align: left;
			padding: 0.85rem 1rem;
			border-radius: var(--radius);
		}

		.toggle-slot {
			margin: 0;
			padding: 0.35rem 0.5rem;
			border-top: 1px solid var(--border);
		}
	}
</style>
