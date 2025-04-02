<script>
	import { onMount } from 'svelte';
	import { theme } from '../stores/themeStore';

	let currentIndex = 0;
	let carouselItems = [
		'Reach New Horizons',
		'Expand Your Reach, One Click at a Time',
		"Let's Talk Web",
		"We Don't Build Websites, We Build Experiences",
		'Break Boundaries, Own the Web'
	];

	let animationClass = 'slide-in';
	let carouselHeight = 'auto';
	let currentTheme = 'dark';

	// Subscribe to theme changes
	theme.subscribe(value => {
		currentTheme = value;
	});

	function adjustHeight() {
		const carouselElement = document.querySelector('.carousel');
		if (carouselElement) {
			carouselHeight = `${carouselElement.clientHeight}px`;
		}
	}

	onMount(() => {
		adjustHeight(); // Set initial height

		const changeText = () => {
			animationClass = 'slide-out';

			setTimeout(() => {
				currentIndex = (currentIndex + 1) % carouselItems.length;
				animationClass = 'slide-in';
				setTimeout(adjustHeight, 50);
			}, 500); // Sync with animation duration
		};

		setInterval(changeText, 3000);
	});
</script>

<div class="hero" data-theme={currentTheme}>
	<div class="logo">
		<img src="/logo.png" alt="Horizons Devs Logo" width="300" height="200" />
	</div>
	<div class="carousel {animationClass}" style="height: {carouselHeight};">
		{carouselItems[currentIndex]}
	</div>
	<button class="cta-button" on:click={() => alert('Welcome to Horizons Devs!')}>
		Discover More
	</button>
	<div class="fun-element">Elevate Your Project with Horizons Devs!</div>
</div>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap');

	/* Theme Colors */
	:root {
		--bg-color: #323232;
		--text-color: #f2f1ec;
		--accent-color: #e53d00;
		--button-bg: #e53d00;
		--button-hover: #ff5722;
	}

	[data-theme='light'] {
		--bg-color: #f2f1ec;
		--text-color: #323232;
		--accent-color: #7e7f9a;
		--button-bg: #7e7f9a;
		--button-hover: #6b6d8a;
	}

	.hero {
		position: relative;
		backdrop-filter: blur(10px);
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100dvh;
		color: var(--text-color);
		text-align: center;
		font-family: 'Montserrat', sans-serif;
		flex-direction: column;
		padding: 2rem;
		overflow: hidden;
	}

	.logo {
		margin-bottom: 1.5rem;
		animation: popIn 1s ease forwards;
	}

	@keyframes popIn {
		0% {
			opacity: 0;
			transform: scale(0.5);
		}
		100% {
			opacity: 1;
			transform: scale(1);
		}
	}

	.carousel {
		position: relative;
		margin-top: 1rem;
		font-size: 3rem;
		font-weight: 800;
		margin-bottom: 1.5rem;
		white-space: normal;
		word-wrap: break-word;
		overflow-wrap: break-word;
		max-width: 90vw;
		text-align: center;
		min-height: 4rem;
		transition: all 0.5s ease;
	}

	.slide-in {
		animation: slideIn 0.5s ease forwards;
	}

	.slide-out {
		animation: slideOut 0.5s ease forwards;
	}

	@keyframes slideIn {
		from {
			opacity: 0;
			transform: translateX(50%);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@keyframes slideOut {
		from {
			opacity: 1;
			transform: translateX(0);
		}
		to {
			opacity: 0;
			transform: translateX(-50%);
		}
	}

	.cta-button {
		margin-top: 2rem;
		padding: 1rem 2.5rem;
		font-size: 1.3rem;
		background-color: var(--button-bg);
		color: var(--text-color);
		border: none;
		border-radius: 30px;
		cursor: pointer;
		transition: transform 0.3s ease, background-color 0.3s;
	}

	.cta-button:hover {
		transform: scale(1.05);
		background-color: var(--button-hover);
	}

	.fun-element {
		position: absolute;
		bottom: 3%;
		right: 3%;
		font-size: 1.5rem;
		color: var(--accent-color);
		opacity: 0.8;
		animation: bounce 1.5s infinite alternate;
		font-weight: light;
	}

	@keyframes bounce {
		from {
			transform: translateY(0);
		}
		to {
			transform: translateY(-10px);
		}
	}

	@media (max-width: 1125px) {
		.carousel {
			font-size: 2rem;
			max-width: 85vw;
		}

		.cta-button {
			font-size: 1rem;
			padding: 0.8rem 2rem;
		}

		.fun-element {
			font-size: 1.2rem;
		}
	}

	@media (max-width: 480px) {
		.carousel {
			font-size: 1.5rem;
			max-width: 80vw;
		}

		.logo img {
			width: 150px;
			height: 100px;
		}

		.cta-button {
			font-size: 0.9rem;
			padding: 0.6rem 1.5rem;
		}

		.fun-element {
			font-size: 1rem;
		}
	}
</style>
