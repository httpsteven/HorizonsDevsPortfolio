<script>
  import MovingBlob from '$lib/components/MovingGradient.svelte';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  export const prerender = true;
</script>

<MovingBlob speed={50} density={8} />
<Navbar />

<div class="content">
  <main class="text-white">
    <slot />
  </main>
</div>

<Footer />

<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>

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

  /* Make sure the content takes up at least full height */
  .content {
    min-height: calc(100vh - 100px); /* Adjust based on the footer height */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  main {
    position: relative;
    z-index: 1;
  }

  footer {
    margin-top: auto;
  }
</style>
