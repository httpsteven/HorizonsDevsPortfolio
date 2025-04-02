<script>
  import { onMount } from 'svelte';
  import { theme } from '../stores/themeStore';
  

  export let speed = 60; // Speed of animation
  let currentTheme = 'dark';

  // Subscribe to theme changes
  theme.subscribe(value => {
    currentTheme = value;
    updateThemeVariables();
  });

  // Generate random position within the viewport considering blob size
  function getRandomPosition() {
    const maxWidth = 100 - 50;  // Blob width is 50%
    const maxHeight = 100 - 50; // Blob height is 50vh
    return {
      top: Math.random() * maxHeight + 'vh',
      left: Math.random() * maxWidth + 'vw'
    };
  }

  // Initial random positions for each blob
  let positions = [
    getRandomPosition(),
    getRandomPosition(),
    getRandomPosition(),
    getRandomPosition()
  ];

  // Function to update CSS variables based on the theme
  function updateThemeVariables() {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (currentTheme === 'light') {
        root.style.setProperty('--bg-color', '#f2f1ec');
        root.style.setProperty('--blob1-color', 'rgba(50, 50, 50, 0.6)');
        root.style.setProperty('--blob2-color', 'rgba(60, 60, 60, 0.6)');
        root.style.setProperty('--blob3-color', 'rgba(40, 40, 40, 0.6)');
        root.style.setProperty('--blob4-color', 'rgba(45, 45, 45, 0.6)');
      } else {
        root.style.setProperty('--bg-color', '#323232');
        root.style.setProperty('--blob1-color', 'rgba(220, 220, 220, 0.834)');
        root.style.setProperty('--blob2-color', 'rgba(211, 211, 211, 0.875)');
        root.style.setProperty('--blob3-color', 'rgba(214, 214, 214, 0.6)');
        root.style.setProperty('--blob4-color', 'rgba(210, 210, 210, 0.6)');
      }
    }
  }

  // Set initial theme variables on mount
  onMount(() => {
    updateThemeVariables();
  });
</script>

<style>
  .background {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background-color: var(--bg-color);
    z-index: -2;
    pointer-events: none;
  }

  /* Blurry Overlay */
  .blur-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    backdrop-filter: blur(75px);
    z-index: -1;
    pointer-events: none;
    opacity: 0.5;
  }

  /* Blobs */
  .blob {
    position: absolute;
    width: 50%;
    height: 50dvh;
    border-radius: 100%;
    filter: blur(100px);
    opacity: 0.8;
    animation: bounce var(--speed) linear infinite;
  }

  /* Blob Colors */
  .blob1 {
    background-color: var(--blob1-color);
    --speed: 20s;
  }

  .blob2 {
    background-color: var(--blob2-color);
    --speed: 25s;
  }

  .blob3 {
    background-color: var(--blob3-color);
    --speed: 30s;
  }

  .blob4 {
    background-color: var(--blob4-color);
    --speed: 35s;
  }

  /* Bounce Animation */
  @keyframes bounce {
    0% {
      transform: translate(0, 0);
    }
    50% {
      transform: translate(calc(100vw - 1000px), calc(100vh - 1000px));
    }
    100% {
      transform: translate(0, 0);
    }
  }
</style>

<div class="background">
  <div
    class="blob blob1"
    style="top: {positions[0].top}; left: {positions[0].left};">
  </div>
  <div
    class="blob blob2"
    style="top: {positions[1].top}; left: {positions[1].left};">
  </div>
  <div
    class="blob blob3"
    style="top: {positions[2].top}; left: {positions[2].left};">
  </div>
  <div
    class="blob blob4"
    style="top: {positions[3].top}; left: {positions[3].left};">
  </div>
  <div class="blur-overlay"></div>
</div>
