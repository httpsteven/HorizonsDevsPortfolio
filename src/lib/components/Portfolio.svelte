<script>
    import { theme } from '../stores/themeStore';

    export let title = "Our Portfolio";
    let currentTheme = 'dark';

    let projects = [
        {
            name: "915 MVMT",
            description: "Premiere party bus service in El Paso and Las Cruces.",
            link: "https://915mvmt.com"
        },
        {
            name: "LumiAura",
            description: "Event management and media sharing platform for weddings and special events.",
            link: "https://lumiaura.net"
        },
        {
            name: "Tsundoku Depot",
            description: "Upcoming platform for managing comic book online store",
            link: "https://tsundokudepot.com"
        },
        {
            name: "Vidipro Photo & Video",
            description: "Professional photo and video services informational website",
            link: "https://vidiprophotovideo.com"
        },
        {
            name: "Navarrete El Paso",
            description: "El Paso Beef Jerky Web Store",
            link: "https://navarreteelpaso.com"
        }
    ];

    theme.subscribe(value => {
        currentTheme = value;
    });
</script>

<section id="portfolio" class="portfolio-section" data-theme="{currentTheme}">
    <div class="container">
        <h2>{title}</h2>
        <div class="portfolio-grid">
            {#each projects as project}
                <div class="portfolio-card">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <a href="{project.link}" target="_blank" class="view-btn">View Project</a>
                </div>
            {/each}
        </div>
    </div>
</section>

<style>
    :root {
        --primary-color: #e53d00;
        --secondary-color: #fff;
        --text-color: #eee;
        --bg-color: rgba(255, 255, 255, 0.02);
        --card-bg: rgba(255, 255, 255, 0.1);
        --border-color: rgba(255, 255, 255, 0.2);
        --box-shadow: rgba(0, 0, 0, 0.2);
        --hover-color: #ff5722;
    }

    [data-theme='light'] {
        --primary-color: #7e7f9a;
        --secondary-color: #000;
        --text-color: #333;
        --bg-color: rgba(255, 255, 255, 0.8);
        --card-bg: rgba(240, 240, 240, 0.8);
        --border-color: rgba(0, 0, 0, 0.2);
        --box-shadow: rgba(0, 0, 0, 0.1);
        --hover-color: #7e7f9a;
    }

    [data-theme='dark'] {
        --primary-color: #e53d00;
        --secondary-color: #fff;
        --text-color: #eee;
        --bg-color: rgba(255, 255, 255, 0.02);
        --card-bg: rgba(255, 255, 255, 0.1);
        --border-color: rgba(255, 255, 255, 0.2);
        --box-shadow: rgba(0, 0, 0, 0.2);
        --hover-color: #ff5722;
    }

    .portfolio-section {
        padding: 6rem 2rem;
        text-align: center;
        backdrop-filter: blur(20px);
        background: var(--bg-color);
        border-radius: 20px;
        transition: all 0.3s ease;
    }

    .container {
        max-width: 1200px;
        margin: 0 auto;
    }

    h2 {
        font-family: 'Montserrat', sans-serif;
        font-weight: 800;
        font-size: 3rem;
        margin-bottom: 2.5rem;
        color: var(--secondary-color);
        text-shadow: 0 2px 8px var(--box-shadow);
    }

    .portfolio-grid {
        display: grid;
        gap: 2.5rem;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .portfolio-card {
        background: var(--card-bg);
        border: 1px solid var(--border-color);
        backdrop-filter: blur(15px);
        box-shadow: 0 8px 32px var(--box-shadow);
        border-radius: 1rem;
        padding: 2rem;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .portfolio-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 12px 24px var(--box-shadow);
    }

    h3 {
        font-family: 'Montserrat', sans-serif;
        font-weight: 600;
        font-size: 1.8rem;
        margin-bottom: 0.8rem;
        color: var(--primary-color);
        text-shadow: 0 1px 4px var(--box-shadow);
    }

    p {
        font-family: 'Montserrat', sans-serif;
        font-weight: 400;
        font-size: 1.1rem;
        line-height: 1.6;
        color: var(--text-color);
        margin-bottom: 1rem;
    }

    .view-btn {
        font-family: 'Montserrat', sans-serif;
        display: inline-block;
        margin-top: 1rem;
        padding: 0.7rem 1.5rem;
        font-size: 1rem;
        font-weight: 600;
        color: var(--secondary-color);
        background: var(--primary-color);
        border: none;
        border-radius: 0.5rem;
        text-decoration: none;
        transition: background 0.3s, transform 0.2s;
    }

    .view-btn:hover {
        background: var(--hover-color);
        transform: scale(1.05);
    }

    @media (max-width: 768px) {
        h2 {
            font-size: 2.5rem;
        }

        h3 {
            font-size: 1.6rem;
        }

        p {
            font-size: 1rem;
        }

        .portfolio-card {
            padding: 1.5rem;
        }

        .view-btn {
            font-size: 0.9rem;
            padding: 0.6rem 1.2rem;
        }
    }
</style>
