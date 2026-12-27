<script lang="ts">
	import { onMount } from 'svelte';
	import { theme } from '../stores/themeStore';
	import { openGame } from '../stores/gameStore';

	let canvas: HTMLCanvasElement;
	let enabled = false;

	const walkRight = [
		'walking-right-1.webp',
		'walking-right-2.webp',
		'walking-right-3.webp',
		'walking-right-4.webp'
	];
	const walkLeft = [
		'walking-left-1.webp',
		'walking-left-2.webp',
		'walking-left-3.webp',
		'walking-left-4.webp'
	];
	const idleRight = ['idle-right.webp'];
	const idleLeft = ['idle-left.webp'];
	const jumpRight = ['jump-right-1.webp', 'jump-right-2.webp', 'jump-right-3.webp'];
	const jumpLeft = ['jump-left-1.webp', 'jump-left-2.webp'];

	const allFrames = [
		...walkRight,
		...walkLeft,
		...idleRight,
		...idleLeft,
		...jumpRight,
		...jumpLeft
	];

	/* --- Tuning ---------------------------------------------------------- */
	const SPRITE_H = 64; // logical draw height, in CSS px
	const MAX_SPEED = 130; // px/s — a stroll, not a sprint
	const ACCEL = 700;
	const FRICTION = 1100;
	// How far he travels per walk frame. Ties the animation to real ground
	// distance so his feet match his speed instead of running on a fixed timer.
	const STRIDE_PX = 17;
	const DEADZONE = 30; // stop this far from the cursor instead of standing on it
	const FLIP_MARGIN = 12; // hysteresis so he doesn't stutter-flip facing
	const GRAVITY = 2400;
	const JUMP_V = -820;
	const MAX_DT = 1 / 30; // a backgrounded tab must not teleport him across the page

	onMount(() => {
		// Cursor-following is meaningless without a real pointer, and the constant
		// animation is exactly what prefers-reduced-motion asks us not to do.
		const wantsMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const hasPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
		if (!wantsMotion || !hasPointer) return;
		enabled = true;

		const ctx = canvas.getContext('2d')!;
		const images: Record<string, HTMLImageElement> = {};
		let ready = 0;

		for (const name of allFrames) {
			const img = new Image();
			img.src = new URL(`../assets/${name}`, import.meta.url).href;
			img.onload = () => ready++;
			img.onerror = () => ready++;
			images[name] = img;
		}

		let accent = '229, 61, 0';
		let isLight = false;
		const unsubscribe = theme.subscribe((value) => {
			isLight = value === 'light';
		});

		/* --- Canvas sizing, DPR-aware ------------------------------------- */
		let width = 0;
		let height = 0;

		function resize() {
			const dpr = window.devicePixelRatio || 1;
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			// Pixel art: nearest-neighbour keeps the sprite crisp instead of smeared.
			ctx.imageSmoothingEnabled = false;
		}

		/* --- Input --------------------------------------------------------- */
		let pointerX = 200;
		let pointerY = -1;
		let hovering = false;

		function onMouseMove(e: MouseEvent) {
			const r = canvas.getBoundingClientRect();
			pointerX = e.clientX - r.left;
			pointerY = e.clientY - r.top;
		}

		function onClick(e: MouseEvent) {
			// The canvas is click-through, so a click on the character can also be a
			// click on a real control underneath it. Let the control win.
			const target = e.target instanceof Element ? e.target : null;
			if (target?.closest('a, button, input, textarea, select, label, [role="dialog"]')) return;

			if (hovering) openGame();
			else player.jump();
		}

		/* --- Player -------------------------------------------------------- */
		const player = {
			x: 120,
			y: 0, // 0 = on the ground, negative = airborne
			vx: 0,
			vy: 0,
			facing: 'right' as 'right' | 'left',
			walkPhase: 0,
			squash: 0, // decays after landing

			get airborne() {
				return this.y < 0;
			},

			jump() {
				if (this.airborne) return;
				this.vy = JUMP_V;
			},

			frame(): HTMLImageElement | undefined {
				let name: string;

				if (this.airborne) {
					const frames = this.facing === 'right' ? jumpRight : jumpLeft;
					// Pick by vertical velocity rather than a timer: rising, apex, falling.
					const phase = this.vy < -220 ? 0 : this.vy < 220 ? 1 : frames.length - 1;
					name = frames[Math.min(phase, frames.length - 1)];
				} else if (Math.abs(this.vx) > 12) {
					const frames = this.facing === 'right' ? walkRight : walkLeft;
					name = frames[Math.floor(this.walkPhase) % frames.length];
				} else {
					name = this.facing === 'right' ? idleRight[0] : idleLeft[0];
				}

				return images[name];
			},

			update(dt: number) {
				const dx = pointerX - this.x;
				const dist = Math.abs(dx);

				if (dist > DEADZONE) {
					// Ease off as he closes the gap so he settles instead of slamming to a stop.
					const approach = Math.min(1, (dist - DEADZONE) / 90);
					const target = Math.sign(dx) * MAX_SPEED * approach;
					const delta = target - this.vx;
					this.vx += Math.sign(delta) * Math.min(Math.abs(delta), ACCEL * dt);
				} else {
					const drop = FRICTION * dt;
					this.vx = Math.abs(this.vx) <= drop ? 0 : this.vx - Math.sign(this.vx) * drop;
				}

				// Only flip once he's clearly committed to a direction.
				if (dx > FLIP_MARGIN) this.facing = 'right';
				else if (dx < -FLIP_MARGIN) this.facing = 'left';

				this.x = Math.max(0, Math.min(width, this.x + this.vx * dt));

				this.vy += GRAVITY * dt;
				this.y += this.vy * dt;

				if (this.y >= 0) {
					if (this.vy > 400) this.squash = 1; // only a real landing squashes
					this.y = 0;
					this.vy = 0;
				}

				this.squash = Math.max(0, this.squash - dt * 6);

				// One frame per STRIDE_PX travelled, so his feet match the ground.
				this.walkPhase += (Math.abs(this.vx) * dt) / STRIDE_PX;
			},

			hitTest(px: number, py: number) {
				const img = this.frame();
				if (!img?.naturalHeight) return false;
				const w = img.naturalWidth * (SPRITE_H / img.naturalHeight);
				const left = this.x - w / 2;
				const top = height - SPRITE_H + this.y;
				return px >= left && px <= left + w && py >= top && py <= top + SPRITE_H;
			},

			draw() {
				const img = this.frame();
				if (!img?.naturalHeight) return;

				const scale = SPRITE_H / img.naturalHeight;
				const w = img.naturalWidth * scale;

				// Squash on landing, keeping his feet planted.
				const squashY = 1 - this.squash * 0.16;
				const squashX = 1 + this.squash * 0.12;
				const drawH = SPRITE_H * squashY;
				const drawW = w * squashX;
				const drawX = Math.round(this.x - drawW / 2);
				const drawY = Math.round(height - drawH + this.y);

				// Contact shadow — grounds him instead of letting him sit on a hard edge.
				const lift = Math.min(1, -this.y / 160);
				const shadowW = drawW * (0.8 - lift * 0.3);
				const shadowAlpha = (isLight ? 0.26 : 0.34) * (1 - lift * 0.65);
				const cx = this.x;
				const cy = height - 3;
				const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, shadowW / 2);
				const shadowColor = isLight ? '0, 0, 0' : accent;
				grad.addColorStop(0, `rgba(${shadowColor}, ${shadowAlpha})`);
				grad.addColorStop(1, `rgba(${shadowColor}, 0)`);

				ctx.save();
				ctx.translate(cx, cy);
				ctx.scale(1, 0.26);
				ctx.translate(-cx, -cy);
				ctx.fillStyle = grad;
				ctx.beginPath();
				ctx.arc(cx, cy, shadowW / 2, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();

				// Soft glow when he's hoverable, so the hidden game is discoverable.
				if (hovering) {
					const gx = this.x;
					const gy = height - SPRITE_H / 2 + this.y;
					const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, SPRITE_H * 0.8);
					glow.addColorStop(0, `rgba(${accent}, 0.28)`);
					glow.addColorStop(1, `rgba(${accent}, 0)`);
					ctx.fillStyle = glow;
					ctx.fillRect(gx - SPRITE_H, gy - SPRITE_H, SPRITE_H * 2, SPRITE_H * 2);
				}

				ctx.drawImage(img, drawX, drawY, Math.round(drawW), Math.round(drawH));
			}
		};

		/* --- Loop ---------------------------------------------------------- */
		let rafId = 0;
		let last = performance.now();

		function loop(now: number) {
			rafId = requestAnimationFrame(loop);

			const dt = Math.min((now - last) / 1000, MAX_DT);
			last = now;

			if (ready < allFrames.length || !width || !height) return;

			player.update(dt);

			const wasHovering = hovering;
			hovering = pointerY >= 0 && player.hitTest(pointerX, pointerY);
			if (hovering !== wasHovering) {
				document.body.style.cursor = hovering ? 'pointer' : '';
			}

			ctx.clearRect(0, 0, width, height);
			player.draw();
		}

		function onVisibility() {
			if (document.hidden) {
				cancelAnimationFrame(rafId);
				rafId = 0;
			} else if (!rafId) {
				last = performance.now();
				rafId = requestAnimationFrame(loop);
			}
		}

		const observer = new ResizeObserver(resize);
		observer.observe(canvas);
		resize();

		window.addEventListener('mousemove', onMouseMove, { passive: true });
		window.addEventListener('click', onClick);
		document.addEventListener('visibilitychange', onVisibility);
		rafId = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(rafId);
			observer.disconnect();
			unsubscribe();
			window.removeEventListener('mousemove', onMouseMove);
			window.removeEventListener('click', onClick);
			document.removeEventListener('visibilitychange', onVisibility);
			document.body.style.cursor = '';
		};
	});
</script>

<canvas bind:this={canvas} class:enabled aria-hidden="true"></canvas>

<style>
	/*
	 * Scoped to this component's canvas — a :global(canvas) rule here also hit the
	 * game modal's canvas. Pointer events stay off because the handlers live on
	 * `window`; with them on, this fixed element ate every click in the bottom
	 * 40vh of the page.
	 */
	canvas {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100vw;
		height: 40vh;
		pointer-events: none;
		z-index: 900;
		opacity: 0;
		transition: opacity 0.6s var(--ease);
	}

	canvas.enabled {
		opacity: 1;
	}
</style>
