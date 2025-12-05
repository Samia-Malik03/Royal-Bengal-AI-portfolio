document.addEventListener('DOMContentLoaded', () => {

    // Elements
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const html = document.documentElement;
    const navbar = document.getElementById('navbar');
    const navLogo = document.getElementById('nav-logo');
    const heroLogo = document.getElementById('hero-logo-container');
    const heroLogoImage = document.getElementById('hero-logo-image');
    const heroContent = document.getElementById('hero-content');
    const typeWriterElement = document.getElementById('typewriter-text');

    // --- THEME & LOGO LOGIC ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.className = savedTheme;
    } else {
        html.className = 'light';
    }
    updateThemeState();

    themeToggle.addEventListener('click', () => {
        if (html.classList.contains('dark')) {
            html.classList.remove('dark');
            html.classList.add('light');
            localStorage.setItem('theme', 'light');
        } else {
            html.classList.remove('light');
            html.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        updateThemeState();
    });

    function updateThemeState() {
        if (html.classList.contains('dark')) {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }

        const logoPath = html.classList.contains('dark') ? 'assets/logo-dark.jpg' : 'assets/logo-light.jpg';
        navLogo.src = logoPath;
        heroLogoImage.src = logoPath;
    }

    // --- ANIMATION LOGIC ---
    const textToType = "Learn. Create. Earn. Powered by Artificial Intelligence.";

    function playIntro() {
        setTimeout(() => {
            heroLogo.classList.add('animate-pop-in');
        }, 100);

        let i = 0;
        function type() {
            if (i < textToType.length) {
                typeWriterElement.innerHTML += textToType.charAt(i);
                i++;
                setTimeout(type, 80);
            } else {
                typeWriterElement.classList.add('typing-cursor');
                setTimeout(() => {
                    heroContent.style.transition = "all 0.8s ease-out";
                    heroContent.style.opacity = "1";
                    heroContent.style.transform = "translateY(0)";
                }, 400);
            }
        }
        setTimeout(type, 800);
    }

    setTimeout(playIntro, 100);

    // --- SCROLL NAVIGATION ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white/95', 'dark:bg-[#050914]/95', 'backdrop-blur-md', 'shadow-sm', 'border-slate-200', 'dark:border-slate-800');
            navLogo.classList.remove('hidden');
        } else {
            navbar.classList.remove('bg-white/95', 'dark:bg-[#050914]/95', 'backdrop-blur-md', 'shadow-sm', 'border-slate-200', 'dark:border-slate-800');
            navLogo.classList.add('hidden');
        }
    });

    // --- INTERSECTION OBSERVER ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-trigger').forEach((el) => observer.observe(el));

    // --- FOOTER TYPEWRITER ---
    const footerText = document.getElementById('footer-text');
    const footerMsg = "Thank you for visiting.";
    let observerFooter = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            let j = 0;
            footerText.innerHTML = "";
            function typeFooter() {
                if (j < footerMsg.length) {
                    footerText.innerHTML += footerMsg.charAt(j);
                    j++;
                    setTimeout(typeFooter, 100);
                }
            }
            typeFooter();
            observerFooter.disconnect();
        }
    });
    observerFooter.observe(footerText);
});