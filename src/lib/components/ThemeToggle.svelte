<script>
    import { theme, toggleTheme } from '../stores/themeStore';
    import { onMount } from 'svelte';
  
    let isDark = true;
  
    // Listen for theme changes
    onMount(() => {
      theme.subscribe((value) => {
        isDark = value === 'dark';
        document.documentElement.setAttribute('data-theme', value);
      });
    });
  
    function handleToggle() {
      toggleTheme();
    }
  </script>
  
  <style>
    .theme-switch {
      --toggle-size: 20px;
      --container-width: 3.5em;
      --container-height: 1.8em;
      --container-light-bg: #7e7f9a;
      --container-dark-bg: #323232;
      --circle-container-diameter: 2em;
      --sun-moon-diameter: 1.5em;
      --sun-bg: #ecca2f;
      --moon-bg: #c4c9d1;
      --spot-color: #959db1;
      --circle-container-offset: calc((var(--circle-container-diameter) - var(--container-height)) / 2 * -1);
    }
  
    .theme-switch {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin-left: 1rem;
    }
  
    .checkbox {
      display: none;
    }
  
    .container {
      width: var(--container-width);
      height: var(--container-height);
      background-color: #f2f1ec;
      border-radius: 6.25em;
      overflow: hidden;
      cursor: pointer;
      position: relative;
      transition: 0.5s cubic-bezier(0, -0.02, 0.4, 1.25);
      display: flex;
      align-items: center;
      box-shadow: 0px 0px 2px;
    }
  
    .checkbox:checked + .container {
      background-color: var(--container-dark-bg);
    }
  
    .circle-container {
      width: var(--circle-container-diameter);
      height: var(--circle-container-diameter);
      background-color: rgba(255, 255, 255, 0.1);
      position: absolute;
      left: var(--circle-container-offset);
      top: 50%;
      transform: translateY(-50%);
      border-radius: 6.25em;
      transition: 0.3s cubic-bezier(0, -0.02, 0.35, 1.17);
      display: flex;
      align-items: center;
      justify-content: center;
    }
  
    .checkbox:checked + .container .circle-container {
      left: calc(100% - var(--circle-container-offset) - var(--circle-container-diameter));
    }
  
    .sun-moon-container {
      pointer-events: auto;
      position: relative;
      z-index: 2;
      width: var(--sun-moon-diameter);
      height: var(--sun-moon-diameter);
      margin: auto;
      border-radius: 6.25em;
      background-color: var(--sun-bg);
      display: flex;
      align-items: center;
      justify-content: center;
    }
  
    .checkbox:checked + .container .sun-moon-container {
      background-color: var(--moon-bg);
    }
  
    .moon, .sun {
      width: 100%;
      height: 100%;
      border-radius: inherit;
      position: relative;
    }
  
    .sun {
      display: block;
      background-color: var(--sun-bg);
    }
  
    .checkbox:checked + .container .sun {
      display: none;
    }
  
    .moon {
      display: none;
      background-color: var(--moon-bg);
    }
  
    .checkbox:checked + .container .moon {
      display: block;
    }
  
    .spot {
      position: absolute;
      background-color: var(--spot-color);
      border-radius: 50%;
    }
  
    .spot:nth-of-type(1) {
      width: 0.45em;
      height: 0.45em;
      top: 0.45em;
      left: 0.2em;
    }
  
    .spot:nth-of-type(2) {
      width: 0.25em;
      height: 0.25em;
      top: 0.6em;
      left: 0.85em;
    }
  
    .spot:nth-of-type(3) {
      width: 0.15em;
      height: 0.15em;
      top: 0.2em;
      left: 0.5em;
    }
  </style>
  
  <label class="theme-switch">
    <input type="checkbox" class="checkbox" bind:checked={isDark} on:change={handleToggle} />
    <div class="container">
      <div class="circle-container">
        <div class="sun-moon-container">
          <div class="sun"></div>
          <div class="moon">
            <div class="spot"></div>
            <div class="spot"></div>
            <div class="spot"></div>
          </div>
        </div>
      </div>
    </div>
  </label>
  