<script>
  import { goto } from '$app/navigation';
  import { theme } from '../stores/themeStore';
  import { onMount } from 'svelte';

  let currentTheme = 'dark';

  // Subscribe to theme changes
  theme.subscribe((value) => {
    currentTheme = value;
    if (typeof window !== 'undefined') {
      updateThemeVariables(value);
    }
  });

  function updateThemeVariables(theme) {
    if (theme === 'dark') {
      document.documentElement.style.setProperty('--bg-color', '#333');
      document.documentElement.style.setProperty('--text-color', '#fff');
      document.documentElement.style.setProperty('--accent-color', '#ff5733');
    } else {
      document.documentElement.style.setProperty('--bg-color', '#f4f4f4');
      document.documentElement.style.setProperty('--text-color', '#333');
      document.documentElement.style.setProperty('--accent-color', '#007bff');
    }
  }

  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Make sure the theme is applied on client-side mount
  onMount(() => {
    updateThemeVariables(currentTheme);
  });
</script>

  
  <footer class="footer" data-theme={currentTheme}>
    <div class="footer-content">
      <!-- Logo -->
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
  
      <!-- Navigation Links -->
      <ul class="footer-links">
        <li><a href="#home" on:click|preventDefault={() => scrollToSection('home')}>Home</a></li>
        <li><a href="#about" on:click|preventDefault={() => scrollToSection('about')}>About Us</a></li>
        <li><a href="#services" on:click|preventDefault={() => scrollToSection('services')}>Services</a></li>
        <li><a href="#portfolio" on:click|preventDefault={() => scrollToSection('portfolio')}>Portfolio</a></li>
        <li><a href="#contact" on:click|preventDefault={() => scrollToSection('contact')}>Contact</a></li>
      </ul>
  
      <!-- Social Links -->
      <div class="social-links">
        <a href="https://www.instagram.com/horizonsdevs" target="_blank" aria-label="Instagram">
          <i class="bi bi-instagram"></i>
        </a>
        <a href="https://www.tiktok.com/@horizonsdevs" target="_blank" aria-label="TikTok">
          <i class="bi bi-tiktok"></i>
        </a>
      </div>
    </div>
  </footer>
  
  <style>
    @import url('https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.8.1/font/bootstrap-icons.min.css');
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap');
  
    .footer {
      background: var(--bg-color);
      padding: 2rem;
      text-align: center;
      margin-top: 3rem;
      border-radius: 1rem;
      box-shadow: 0 0.4rem 0.8rem rgba(0, 0, 0, 0.1);
      font-family: 'Montserrat', sans-serif;
      transition: background-color 0.3s ease;
    }
  
    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      max-width: 1200px;
      margin: 0 auto;
    }
  
    .logo {
      cursor: pointer;
      transition: transform 0.3s ease;
    }
  
    .logo:hover {
      transform: scale(1.05);
    }
  
    .footer-links {
      display: flex;
      gap: 1.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
  
    .footer-links a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 1.1rem;
      font-weight: 600;
      transition: color 0.3s;
    }
  
    .footer-links a:hover {
      color: var(--accent-color);
    }
  
    .social-links {
      display: flex;
      gap: 1.5rem;
    }
  
    .social-links a {
      color: var(--text-color);
      font-size: 1.5rem;
      transition: color 0.3s;
    }
  
    .social-links a:hover {
      color: var(--accent-color);
    }
  
    @media (max-width: 768px) {
      .footer-content {
        flex-direction: column;
        text-align: center;
        gap: 1rem;
      }
  
      .footer-links {
        flex-wrap: wrap;
        justify-content: center;
      }
  
      .social-links {
        justify-content: center;
      }
    }
  </style>
  