<script context="module">
    export const prerender = true;
</script>

<script>
    import Hero from '$lib/components/Hero.svelte';
    import About from '$lib/components/About.svelte';
    import Services from '$lib/components/Services.svelte';
    import Portfolio from '$lib/components/Portfolio.svelte';
    import Contact from '$lib/components/Contact.svelte';
</script>

<!-- Main Sections -->
<section id="home">
    <Hero />
</section>

<section id="about">
    <About />
</section>

<section id="services">
    <Services />
</section>

<section id="portfolio">
    <Portfolio />
</section>

<section id="contact">
    <Contact />
</section>

<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap');

    body, html {
      font-family: 'Montserrat', sans-serif;
      margin: 0;
      padding: 0;
      height: 100%;
      width: 100%;
      overflow-x: hidden;
    }

    main {
      position: relative;
      z-index: 1;
    }
</style>
