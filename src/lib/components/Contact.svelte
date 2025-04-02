<script>
    import { theme } from '../stores/themeStore';

    let currentTheme = 'dark';

    // Subscribe to theme changes
    theme.subscribe(value => {
        currentTheme = value;
    });
</script>

<section id="contact" class="contact-section" data-theme={currentTheme}>
    <div class="contact-container">
        <!-- Left Side: Form -->
        <div class="contact-form">
            <h2>Get in Touch</h2>
            <form action="https://formspree.io/f/xyzejkqo" method="POST">
                <div class="input-group">
                    <label for="name">Name</label>
                    <input type="text" name="name" placeholder="Your Name" required />
                </div>
                <div class="input-group">
                    <label for="email">Email</label>
                    <input type="email" name="email" placeholder="Your Email" required />
                </div>
                <div class="input-group">
                    <label for="message">Message</label>
                    <textarea name="message" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </div>

        <!-- Right Side: Contact Info -->
        <div class="contact-info">
            <h2>Contact Us</h2>
            <p>Let us take you over the horizons</p>
            <p><i class="bi bi-telephone-fill"></i> 915-201-0892</p>
            <p><i class="bi bi-envelope-fill"></i> sales@horizonsdevs.com</p>
        </div>
    </div>
</section>

<style>
    @import url('https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.7.2/font/bootstrap-icons.min.css');

    :root {
        --text-color: #e2e2e2;
        --bg-color: rgba(0, 0, 0, 0.4);
        --accent-color: #e53d00;
        --box-shadow: 0px 0px 2px rgba(0, 0, 0, 0.3);
        --input-bg: rgba(255, 255, 255, 0.05);
        --button-color: #e53d00;
        --button-text: #fff;
        --info-bg: rgba(0, 0, 0, 0.4);
        --text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.6);
    }

    [data-theme='light'] {
        --text-color: #323232;
        --bg-color: rgba(255, 255, 255, 0.5);
        --accent-color: #7e7f9a;
        --box-shadow: 0px 0px 2px rgba(0, 0, 0, 0.15);
        --input-bg: rgba(0, 0, 0, 0.05);
        --button-color: #7e7f9a;
        --button-text: #fff;
        --info-bg: rgba(240, 240, 240, 0.5);
        --text-shadow: 1px 1px 4px rgba(255, 255, 255, 0.6);
    }

    .contact-section {
        padding: 4rem 2rem;
        text-align: center;
        color: var(--text-color);
    }

    .contact-container {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        flex-wrap: wrap;
        max-width: 1200px;
        margin: 0 auto;
    }

    .contact-form, .contact-info {
        backdrop-filter: blur(10px);
        padding: 2rem;
        border-radius: 1.5rem;
        width: 100%;
        max-width: 500px;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .contact-form:hover, .contact-info:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px var(--box-shadow);
    }

    h2 {
        margin-bottom: 1rem;
        font-size: 2rem;
        color: var(--accent-color);
        text-shadow: var(--text-shadow);
    }

    p {
        margin: 0.5rem 0;
        font-size: 1.1rem;
        text-shadow: var(--text-shadow);
    }

    .input-group {
        margin-bottom: 1rem;
    }

    input, textarea {
        width: 100%;
        padding: 0.8rem;
        margin: 0.2rem 0;
        border-radius: 0.5rem;
        background-color: var(--input-bg);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: var(--text-color);
        outline: none;
        text-shadow: var(--text-shadow);
    }

    textarea {
        resize: none;
        height: 120px;
    }

    button {
        padding: 0.8rem 2rem;
        background-color: var(--button-color);
        color: var(--button-text);
        border: none;
        border-radius: 0.5rem;
        cursor: pointer;
        transition: background-color 0.3s ease;
        text-shadow: var(--text-shadow);
    }

    button:hover {
        background-color: darken(var(--button-color), 10%);
    }

    i {
        margin-right: 0.5rem;
        font-size: 1.2rem;
        text-shadow: var(--text-shadow);
    }

    @media (max-width: 768px) {
        .contact-container {
            flex-direction: column;
        }

        .contact-form, .contact-info {
            max-width: 100%;
        }
    }
</style>
