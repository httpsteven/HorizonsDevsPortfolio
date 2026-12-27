<script lang="ts">
	import { createEventDispatcher, onMount } from 'svelte';
	import { theme } from '../stores/themeStore';
	import { get } from 'svelte/store';

	const dispatch = createEventDispatcher();
	let canvas: HTMLCanvasElement;
	let isTouch = false;
	let ctx: CanvasRenderingContext2D;

	// Character frames
	const walkRight = [
		'walking-right-1.webp',
		'walking-right-2.webp',
		'walking-right-3.webp',
		'walking-right-4.webp'
	];
	const idleRight = ['idle-right.webp'];
	const jumpRight = ['jump-right-1.webp', 'jump-right-2.webp', 'jump-right-3.webp'];
	const allFrames = [...walkRight, ...idleRight, ...jumpRight];

	const images: Record<string, HTMLImageElement> = {};
	let loadedCount = 0;

	let gameOver = false;
	let score = 0;
	let rafId: number;
	let canRestart = false;

	const gravity = 1;
	const jumpVelocity = -15;

	// Theme-based background
	const backgroundImage = new Image();
	let currentTheme = 'dark';
	backgroundImage.src = new URL(
		`../assets/bg-loop-${currentTheme === 'light' ? 'day' : 'night'}.webp`,
		import.meta.url
	).href;

	theme.subscribe((newTheme) => {
		if (newTheme !== currentTheme) {
			currentTheme = newTheme;
			backgroundImage.src = new URL(
				`../assets/bg-loop-${newTheme === 'light' ? 'day' : 'night'}.webp`,
				import.meta.url
			).href;
		}
	});

	let bgX = 0;
	const bgScrollSpeed = 2;

	class Player {
		x = 50;
		y = 0;
		vy = 0;
		state: 'walk' | 'idle' | 'jump' = 'idle';
		frame = 0;
		timer = 0;
		frameMs = 150;
		_w = 0;
		_h = 0;

		onGround() {
			return this.y >= canvas.height - this._h;
		}

		jump() {
			if (this.onGround()) {
				this.vy = jumpVelocity;
				this.state = 'jump';
				this.frame = 0;
				this.timer = 0;
			}
		}

		getFrames() {
			if (this.state === 'jump') return jumpRight;
			if (this.state === 'walk') return walkRight;
			return idleRight;
		}

		update(dt: number) {
			this.vy += gravity;
			this.y += this.vy;

			if (this.y > canvas.height - this._h) {
				this.y = canvas.height - this._h;
				this.vy = 0;
				if (this.state === 'jump') {
					this.state = 'walk';
					this.frame = 0;
				}
			}

			if (this.onGround() && this.state !== 'jump') {
				this.state = 'walk';
			}

			this.timer += dt * 1000;
			if (this.timer > this.frameMs) {
				this.timer = 0;
				this.frame = (this.frame + 1) % this.getFrames().length;
			}
		}

		draw() {
			const frames = this.getFrames();
			const img = images[frames[this.frame]];
			if (!img) return;

			const scale = 64 / img.naturalHeight;
			const w = img.naturalWidth * scale;
			const h = 64;

			this._w = w;
			this._h = h;

			ctx.drawImage(img, this.x, this.y, w, h);
		}

		getBounds() {
			return { x: this.x, y: this.y, w: this._w, h: this._h };
		}
	}

	class Obstacle {
		x = canvas.width;
		y = 0;
		w = 24;
		h = 40;
		speed = 6;

		constructor() {
			this.y = canvas.height - this.h;
		}

		update() {
			this.x -= this.speed;
		}

		draw() {
			const img = images['cone'];
			if (!img || !img.complete) return;

			const scale = 40 / img.naturalHeight;
			const w = img.naturalWidth * scale;
			const h = 40;
			this.w = w;
			this.h = h;
			this.y = canvas.height - h;

			ctx.drawImage(img, this.x, this.y, w, h);
		}

		collides(player: Player) {
			const a = this;
			const b = player.getBounds();
			return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
		}
	}

	let player: Player;
	let obstacles: Obstacle[] = [];
	let spawnTimer = 0;

	function update() {
		const dt = 1 / 60;
		bgX -= bgScrollSpeed;
		if (bgX <= -canvas.width) bgX = 0;

		ctx.clearRect(0, 0, canvas.width, canvas.height);
		if (backgroundImage.complete) {
			ctx.drawImage(backgroundImage, bgX, 0, canvas.width, canvas.height);
			ctx.drawImage(backgroundImage, bgX + canvas.width, 0, canvas.width, canvas.height);
		}

		player.update(dt);
		player.draw();

		spawnTimer += dt;
		if (spawnTimer > 2) {
			obstacles.push(new Obstacle());
			spawnTimer = 0;
		}

		for (let o of obstacles) {
			o.update();
			o.draw();
			if (o.collides(player)) {
				gameOver = true;
			}
		}

		obstacles = obstacles.filter((o) => o.x + o.w > 0);

		ctx.fillStyle = 'white';
		ctx.font = 'bold 30px monospace';
		ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
		ctx.shadowBlur = 6;
		ctx.fillText(`${Math.floor(score)}`, 26, 50);
		ctx.shadowBlur = 0;

		if (gameOver) {
			canRestart = true;
			cancelAnimationFrame(rafId);
			return;
		}

		score += dt * 60;
		rafId = requestAnimationFrame(update);
	}

	function startGame() {
		gameOver = false;
		canRestart = false;
		score = 0;
		bgX = 0;
		player = new Player();
		player.y = canvas.height - 64;
		obstacles = [];
		spawnTimer = 0;
		rafId = requestAnimationFrame(update);
	}

	function jump() {
		if (!gameOver) player.jump();
	}

	onMount(() => {
		// Fixed internal resolution — the game's physics are tuned to this
		// coordinate space. CSS scales the canvas to fit; the buffer never changes.
		canvas.width = 900;
		canvas.height = 400;
		ctx = canvas.getContext('2d')!;
		ctx.imageSmoothingEnabled = false;

		allFrames.forEach((name) => {
			const img = new Image();
			img.src = new URL(`../assets/${name}`, import.meta.url).href;
			img.onload = () => loadedCount++;
			images[name] = img;
		});

		const cone = new Image();
		cone.src = new URL(`../assets/cone.webp`, import.meta.url).href;
		cone.onload = () => loadedCount++;
		images['cone'] = cone;

		function onKeydown(e: KeyboardEvent) {
			if (e.code === 'Space' || e.code === 'ArrowUp') {
				e.preventDefault(); // Space would otherwise scroll the page behind the modal
				jump();
			}
			if (e.code === 'Enter' && canRestart) startGame();
			if (e.code === 'Escape') close();
		}

		function onCanvasClick() {
			if (gameOver && canRestart) startGame();
			else jump();
		}

		document.addEventListener('keydown', onKeydown);
		canvas.addEventListener('click', onCanvasClick);

		isTouch = window.matchMedia('(hover: none)').matches;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		startGame();

		return () => {
			cancelAnimationFrame(rafId);
			// These outlived the modal before, so Space kept hijacking the page.
			document.removeEventListener('keydown', onKeydown);
			canvas.removeEventListener('click', onCanvasClick);
			document.body.style.overflow = previousOverflow;
		};
	});

	function close() {
		cancelAnimationFrame(rafId);
		dispatch('close');
	}
</script>

<div class="modal-overlay" role="dialog" aria-modal="true" aria-label="Mini game">
	<div class="modal" class:light-theme={currentTheme === 'light'}>
		<div class="modal-bar">
			<span class="game-title">Dodge the cones</span>
			<button class="close-btn" on:click={close} aria-label="Close game">×</button>
		</div>

		<div class="stage">
			<canvas bind:this={canvas}></canvas>

			<div class="game-over-ui {gameOver && canRestart ? 'visible' : 'hidden'}">
				<h1>Game Over</h1>
				<p class="final-score">Score {Math.floor(score)}</p>
				<button class="restart-btn" on:click={startGame}>Restart</button>
			</div>
		</div>

		<p class="hint">
			{isTouch ? 'Tap to jump' : 'Space or click to jump · Esc to close'}
		</p>
	</div>
</div>

<style>
	:root {
		--bg-color: #00132d;
	}
	.modal-overlay {
		position: fixed;
		inset: 0;
		padding: 1rem;
		background: rgba(0, 0, 0, 0.88);
		backdrop-filter: blur(6px);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 998;
	}

	.game-over-ui {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
		text-align: center;
		/* Scrim so the heading stays readable over the city scene */
		background: rgba(0, 8, 22, 0.72);
		border-radius: var(--radius, 14px);
		transition:
			opacity 0.3s ease,
			transform 0.3s ease;
		pointer-events: none;
		z-index: 0;
		opacity: 0;
	}

	.game-over-ui.visible {
		pointer-events: auto;
		z-index: 10;
		opacity: 1;
		transform: scale(1);
	}

	.game-over-ui.hidden {
		opacity: 0;
		transform: scale(0.97);
		pointer-events: none;
		z-index: 0;
	}

	.final-score {
		margin: 0 0 0.4rem;
		font-family: var(--font-mono, monospace);
		font-size: 0.85rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #fff;
		opacity: 0.85;
	}

	/*
	 * The overlay already centers this with flex, so the modal is a normal
	 * in-flow box — `position: relative` is only here to anchor the game-over UI.
	 */
	.modal {
		position: relative;
		display: flex;
		flex-direction: column;
		/*
		 * The third term keeps the 900x400 play area inside the viewport on short
		 * landscape phones: available height x the 2.25 aspect ratio.
		 */
		width: min(900px, 92vw, calc((88dvh - 7rem) * 2.25));
		min-width: 260px;
		max-height: 94dvh;
		padding: 0.6rem;
		background: #00132d;
		color: #fff;
		border: 2px solid hotpink;
		border-radius: var(--radius-lg, 22px);
		box-shadow: 0 0 24px rgba(255, 105, 180, 0.45);
		/* Without this the 900px canvas buffer spilled outside the frame. */
		overflow: hidden;
		z-index: 999;
	}

	.modal.light-theme {
		background: rgba(242, 241, 236, 0.97);
		color: #323232;
	}

	.modal-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 0.25rem 0.5rem;
	}

	.game-title {
		font-family: var(--font-mono, monospace);
		font-size: 0.8rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		opacity: 0.75;
	}

	/* Below the play area, so it can never collide with the Game Over heading. */
	.hint {
		margin: 0.5rem 0 0.15rem;
		text-align: center;
		font-family: var(--font-mono, monospace);
		font-size: 0.7rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		opacity: 0.55;
	}

	/* Anchors the Game Over overlay to the play area rather than the whole modal. */
	.stage {
		position: relative;
		display: flex;
		min-height: 0;
	}

	/*
	 * Scales to the modal instead of forcing its intrinsic 900px width.
	 * `min-width: 0` lets it shrink as a flex item; `pixelated` keeps the
	 * sprites crisp at any scale.
	 */
	canvas {
		display: block;
		width: 100%;
		min-width: 0;
		height: auto;
		aspect-ratio: 900 / 400;
		border-radius: var(--radius, 14px);
		image-rendering: pixelated;
		cursor: pointer;
		/* Removes the 300ms double-tap delay so taps jump immediately */
		touch-action: manipulation;
	}

	.close-btn {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		/* 44px minimum touch target */
		width: 44px;
		height: 44px;
		font-size: 1.5rem;
		line-height: 1;
		background: none;
		border: none;
		color: inherit;
		cursor: pointer;
		border-radius: 999px;
		transition: color 0.2s ease;
		touch-action: manipulation;
		z-index: 1000;
	}

	.close-btn:hover {
		color: hotpink;
	}

	.restart-btn {
		margin-top: 0.75rem;
		background: hotpink;
		color: black;
		font-weight: bold;
		border: none;
		min-height: 44px;
		padding: 0.6rem 1.6rem;
		border-radius: 999px;
		cursor: pointer;
		touch-action: manipulation;
		z-index: 1000;
	}
	h1 {
		margin: 0;
		font-family: 'Neonderthaw', cursive;
		font-size: clamp(1.9rem, 7vw, 3.25rem);
		line-height: 1.1;
		color: hotpink;
		text-shadow:
			0 0 2px var(--neon-title),
			0 0 4px var(--neon-glow),
			0 0 8px var(--neon-glow-2),
			0 0 12px var(--neon-glow-2);
		z-index: 1000;
	}
</style>
