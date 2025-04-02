<script>
    import { theme } from '../stores/themeStore';

    export let title = "Our Services";
    let currentTheme = 'dark';

    // Subscribe to theme changes
    theme.subscribe(value => {
        currentTheme = value;
    });
</script>

<section id="services" class="services-section" data-theme={currentTheme}>
    <div class="container">
        <h2>{title}</h2>
        <div class="services-grid">
            <div class="service-item">
                <i class="bi bi-laptop service-icon"></i>
                <h3>Custom Web Application Development</h3>
                <p>We craft tailored web applications that align with your business objectives, ensuring scalability and performance.</p>
            </div>
            <div class="service-item">
                <i class="bi bi-gear service-icon"></i>
                <h3>Business Process Automation</h3>
                <p>Optimize operations by automating repetitive tasks, enhancing efficiency and reducing operational costs.</p>
            </div>
            <div class="service-item">
                <i class="bi bi-phone service-icon"></i>
                <h3>Responsive & Mobile-First Design</h3>
                <p>Designing intuitive interfaces that provide seamless experiences across all devices, prioritizing mobile usability.</p>
            </div>
            <div class="service-item">
                <i class="bi bi-bar-chart-line service-icon"></i>
                <h3>Data Integration & Management</h3>
                <p>Seamlessly integrate and manage data across platforms, ensuring consistency and accessibility for informed decision-making.</p>
            </div>
        </div>
    </div>
</section>

<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap');
    @import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.2/font/bootstrap-icons.css');

    :root {
        --primary-blue: #7e7f9a;
        --accent-red: #e53d00;
        --text-light: #fff;
        --text-dark: #141414;
        --shadow-light: rgba(244, 244, 244, 0.4);
        --shadow-dark: rgba(255, 255, 255, 0.25);
    }

    [data-theme='light'] {
        --text-color: var(--text-dark);
        --title-color: var(--primary-blue);
        --text-shadow: var(--shadow-light);
    }

    [data-theme='dark'] {
        --text-color: var(--text-light);
        --title-color: var(--accent-red);
        --text-shadow: var(--shadow-dark);
    }

    .services-section {
        padding: 5rem 2rem 2rem 2rem;
        text-align: center;
        margin: 0 auto;
        max-width: 1200px;
    }

    h2 {
        font-family: 'Montserrat', sans-serif;
        font-weight: 800;
        font-size: 3rem;
        margin-bottom: 2rem;
        color: var(--title-color);
        text-shadow: 2px 2px 4px var(--text-shadow);
    }

    .services-grid {
        display: grid;
        gap: 2rem;
        justify-content: center;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .service-item {
        padding: 1.5rem;
        margin: 0.5rem;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }

    .service-icon {
        font-size: 3rem;
        color: var(--title-color);
        margin-bottom: 0.5rem;
        text-shadow: 1px 1px 3px var(--text-shadow);
    }

    h3 {
        font-family: 'Montserrat', sans-serif;
        font-weight: 700;
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
        color: var(--title-color);
        text-shadow: 2px 2px 6px var(--text-shadow);
    }

    p {
        font-family: 'Montserrat', sans-serif;
        font-weight: 400;
        font-size: 1.1rem;
        line-height: 1.6;
        color: var(--text-color);
        margin: 0.5rem 0;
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

        .services-section {
            padding: 3rem 1rem;
        }

        .service-icon {
            font-size: 2.5rem;
        }
    }
</style>
