<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import ThemeToggle from './ThemeToggle.svelte';
  import { theme } from '../stores/themeStore';

  let isSticky = false;
  let menuOpen = false;
  let currentTheme = 'dark';

  // Subscribe to theme changes
  theme.subscribe(value => {
    currentTheme = value;
  });

  // Smooth scrolling to section
  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      menuOpen = false; // Close the menu after navigation
    }
  }

  onMount(() => {
    const handleScroll = () => {
      isSticky = window.scrollY > 20;
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  });

  function toggleMenu() {
    menuOpen = !menuOpen;
  }
</script>

<nav class:sticky={isSticky} class="navbar" data-theme={currentTheme}>
  <div class="navbar-content">
    <div class="logo" on:click={() => goto('/')}>
      <svg
        width="100"
        height="48"
        viewBox="0 0 1622 779"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        class="logo-svg"
      >
        <path
          d="M533.933 74.5165C432.752 182.958 0 577.583 0 577.583C0.171418 579.323 0.55248 580.077 2.05096 580.792L347.296 584L715.785 239.425L796.456 313.858L738.656 369.683H998.817L1100.68 272.15V270.867C1108.14 264.793 982.912 164.351 894.218 74.5165C805.525 -15.3179 635.114 -33.9251 533.933 74.5165Z"
          fill="var(--text-color)"
        />
        <path
          d="M1118.62 712.522C1214.01 615.779 1622 263.724 1622 263.724C1621.84 262.173 1621.48 261.5 1620.07 260.862L1294.58 258L947.173 565.403L871.118 499L925.611 449.197H680.336L584.3 536.209V537.354C577.264 542.772 695.331 632.379 778.95 712.522C862.568 792.665 1023.23 809.265 1118.62 712.522Z"
          fill="var(--text-color)"
        />
      </svg>
    </div>

    <!-- Hamburger Menu -->
    <button class="hamburger" on:click={toggleMenu} aria-label="Toggle Menu">
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
    </button>

    <!-- Navigation Links -->
    <ul class="nav-links {menuOpen ? 'open' : ''}">
      <li><a href="#home" on:click|preventDefault={() => scrollToSection('home')}>Home</a></li>
      <li><a href="#about" on:click|preventDefault={() => scrollToSection('about')}>About Us</a></li>
      <li><a href="#services" on:click|preventDefault={() => scrollToSection('services')}>Services</a></li>
      <li><a href="#portfolio" on:click|preventDefault={() => scrollToSection('portfolio')}>Portfolio</a></li>
      <li><a href="#contact" on:click|preventDefault={() => scrollToSection('contact')}>Contact</a></li>
      <!-- Theme Toggle -->
      <li><ThemeToggle /></li>
    </ul>
  </div>
</nav>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap');

  :root {
    --bg-color: #323232;
    --text-color: #f2f1ec;
    --accent-color: #e53d00;
  }

  [data-theme='light'] {
    --bg-color: #f2f1ec;
    --text-color: #323232;
    --accent-color: #7e7f9a;
  }

  .navbar {
    position: fixed;
    top: 1rem;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    background: var(--bg-color);
    padding: 1rem 3rem;
    border-radius: 1.5rem;
    box-shadow: 0 0.4rem 0.8rem rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease-in-out;
    z-index: 1000;
    font-family: 'Montserrat', sans-serif;
    backdrop-filter: blur(10px);
  }

  .navbar.sticky {
    top: 0;
    left: 0;
    transform: none;
    width: 100%;
    background: var(--bg-color);
    border-radius: 0;
  }

  .navbar-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  .logo {
    cursor: pointer;
    transition: transform 0.3s ease;
  }

  .logo:hover {
    transform: scale(1.05);
  }

  .nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
    align-items: center;
    margin: 0;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  .nav-links.open {
    transform: translateX(0);
    opacity: 1;
  }

  .nav-links a {
    color: var(--text-color);
    text-decoration: none;
    font-size: 1.1rem;
    font-weight: 600;
    transition: color 0.3s;
  }

  .nav-links a:hover {
    color: var(--accent-color);
  }

  .hamburger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 0.3rem;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 1010;
    position: relative;
    height: 2.5rem;
    width: 2.5rem;
    transition: transform 0.3s ease-in-out;
  }

  .hamburger .line {
    width: 2rem;
    height: 0.2rem;
    background: var(--text-color);
    border-radius: 0.1rem;
    transition: all 0.3s ease-in-out;
  }

  @media (max-width: 920px) {
    .hamburger {
      display: flex;
    }

    .nav-links {
      position: absolute;
      top: 100%;
      right: 0;
      flex-direction: column;
      background: var(--bg-color);
      width: 60%;
      padding: 1rem;
      border-radius: 1rem;
      box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.3);
      transform: translateX(100%);
      opacity: 0;
      pointer-events: none;
    }

    .nav-links.open {
      transform: translateX(0);
      opacity: 1;
      pointer-events: auto;
    }

    .nav-links li {
      text-align: center;
      padding: 1rem 0;
    }
  }
</style>
