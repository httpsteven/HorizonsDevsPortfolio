<script>
    import { theme } from '../stores/themeStore';
    import { onMount } from 'svelte';

    export let companyName = 'Horizons Devs';
    export let companyDescription = `
        At Horizons Devs, we are dedicated to creating impactful digital solutions that seamlessly integrate technology with human experience. 
        Our focus is on crafting efficient, reliable, and scalable applications that empower businesses to exceed their goals. 
        Driven by innovation and a passion for problem-solving, we build more than just software — we build experiences that last.
    `;
    export let visionStatement = `
        Our vision is to seamlessly blend advanced technology with practical applications that drive real-world success. 
        We are committed to building robust, scalable solutions that empower businesses to navigate the ever-evolving digital landscape.
    `;
    export let values = [
        {
            title: 'Innovation',
            description: 'We push the boundaries of technology to deliver solutions that keep our clients ahead of the competition.'
        },
        {
            title: 'Reliability',
            description: 'Our commitment to quality and dependability ensures that our solutions stand strong over time and evolve with your needs.'
        },
        {
            title: 'Collaboration',
            description: 'We work closely with clients to understand their vision and create tailored solutions that exceed expectations.'
        },
        {
            title: 'Adaptability',
            description: 'Our solutions are designed to grow with you, adapting to changing environments and emerging challenges.'
        }
    ];
    export let processSteps = [
        {
            title: 'Discovery & Planning',
            description: 'We begin by immersing ourselves in your vision, setting clear goals and crafting a roadmap to achieve them.'
        },
        {
            title: 'Prototyping & Design',
            description: 'We create intuitive and visually captivating interfaces, ensuring an optimal user experience at every touchpoint.'
        },
        {
            title: 'Development & Testing',
            description: 'Our code is crafted with precision, following best practices for performance, security, and maintainability. Rigorous testing ensures reliability.'
        },
        {
            title: 'Deployment & Support',
            description: 'We guide your project from launch to maintenance, providing continuous support to keep your solution performing flawlessly.'
        }
    ];

    let currentTheme = 'dark';

    theme.subscribe(value => {
        currentTheme = value;
    });
</script>

<style>
    :root {
        --text-color: #e2e2e2;
        --bg-color: rgba(4, 4, 4, 0.4);
        --accent-color: #e53d00;
        --box-shadow: rgba(0, 0, 0, 0.2);
        --text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
        transition: all ease-in-out 0.3s;
    }

    [data-theme='light'] {
        --text-color: #141414;
        --bg-color: rgba(240, 240, 240, 0.259);
        --accent-color: #7e7f9a;
        --box-shadow: rgba(0, 0, 0, 0.1);
        --text-shadow: 1px 1px 3px rgba(255, 255, 255, 0.5);
        --accent-color-b: #7e7f9a6d;
    }

    [data-theme='dark'] {
        --text-color: #e2e2e2;
        --bg-color: rgba(4, 4, 4, 0.4);
        --accent-color: #e53d00;
        --box-shadow: rgba(0, 0, 0, 0.2);
        --text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
        --accent-color-b: #e53d006a;
    }

    .about-section {
        padding: 4rem 2rem 2rem 2rem;
        text-align: center;
        color: var(--text-color);
        backdrop-filter: blur(10px);
    }

    .about-section h1, h2, h3 {
        margin: 1rem 0;
        color: var(--text-color);
        text-shadow: var(--text-shadow);
    }

    .company-description, .vision-statement {
        margin: 1.5rem auto;
        max-width: 800px;
        line-height: 1.8;
        font-size: 1.2rem;
        color: var(--text-color);
        text-shadow: var(--text-shadow);
    }

    .values, .process-steps {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1.5rem;
        margin: 2rem 0;
    }

    .value, .step {
        background-color: var(--bg-color);
        padding: 1.5rem;
        border-radius: 12px;
        backdrop-filter: blur(12px);
        width: 280px;
        box-shadow: 0 6px 12px var(--box-shadow);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        color: var(--text-color);
        text-shadow: var(--text-shadow);
    }

    .value:hover, .step:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px var(--box-shadow);
    }

    .value h3, .step h3 {
        margin-bottom: 0.5rem;
        font-size: 1.4rem;
        color: var(--accent-color);
        text-shadow: var(--text-shadow);
    }

    .value p, .step p {
        font-size: 1.1rem;
        line-height: 1.6;
        color: var(--text-color);
        text-shadow: var(--text-shadow);
    }

    /* Focal Point Statement */
    .focal-point {
    background: var(--accent-color-b);
    color: white;
    text-align: center;
    padding: 2rem;
    margin: 2rem 0;
    border-radius: 3rem;
    box-shadow: 0 8px 16px var(--box-shadow);

    /* Adding background blur */
    backdrop-filter: blur(10px); /* Adjust the blur amount as needed */
    -webkit-backdrop-filter: blur(10px); /* For Safari support */
}


    .focal-point h1 {
        margin: 0.5rem 0;
        font-size: 2.5rem;
        font-family: 'Montserrat', sans-serif;
        color: white;
    }

    .focal-point p {
        font-size: 1.2rem;
        margin-top: 1rem;
        color: white;
        line-height: 1.6;
    }

    @media (max-width: 768px) {
        .about-section {
            padding: 5rem 2rem 2rem 2rem;
        }

        .company-description, .vision-statement {
            font-size: 1rem;
        }

        .value, .step {
            width: 100%;
        }
    }
</style>

<section class="about-section" data-theme="{currentTheme}">
    <!-- Company Description -->
    <h1>About {companyName}</h1>
    <p class="company-description">{companyDescription}</p>

    <!-- Focal Point Statement: Code-First Approach -->
    <div class="focal-point">
        <h1>Code First. Always.</h1>
        <p>We don't do WordPress. Ever. We're code-first, crafting solutions from the ground up with dedication to quality, performance, and innovation. 
        At Horizons Devs, we build from scratch to deliver unmatched results — because your project deserves nothing less.</p>
    </div>

    <!-- Vision Statement -->
    <h2>Our Vision</h2>
    <p class="vision-statement">{visionStatement}</p>

    <!-- Our Values -->
    <h2>Our Values</h2>
    <div class="values">
        {#each values as value}
            <div class="value">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
            </div>
        {/each}
    </div>

    <!-- Design Process -->
    <h2>Our Design Process</h2>
    <div class="process-steps">
        {#each processSteps as step}
            <div class="step">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
            </div>
        {/each}
    </div>
</section>
