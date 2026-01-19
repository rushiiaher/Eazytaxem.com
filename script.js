// Global Header Logic
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');

    // Handle Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }

    // Close menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Sliding Underline Logic
    if (navLinks) {
        const indicator = document.createElement('span');
        indicator.classList.add('nav-indicator');
        navLinks.appendChild(indicator);

        function updateIndicator(link) {
            // If on mobile, do nothing (indicator is hidden via CSS, but good to save cycles)
            if (window.innerWidth <= 960) return;

            if (!link) {
                indicator.style.width = '0';
                return;
            }

            // Use transform for hardware accelerated movement
            indicator.style.width = `${link.offsetWidth}px`;
            indicator.style.transform = `translate3d(${link.offsetLeft}px, 0, 0)`;
        }

        const activeLink = document.querySelector('.nav-links a.active');

        // Initialize immediately
        if (activeLink) updateIndicator(activeLink);

        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                updateIndicator(link);
            });
        });

        navLinks.addEventListener('mouseleave', () => {
            const currentActive = document.querySelector('.nav-links a.active');
            if (currentActive) {
                updateIndicator(currentActive);
            } else {
                indicator.style.width = '0';
            }
        });

        window.addEventListener('resize', () => {
            const currentActive = document.querySelector('.nav-links a.active');
            if (currentActive) updateIndicator(currentActive);
        });
    }


    // Scroll Reveal Logic (Standardized)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Theme Toggle Logic
    const initThemeToggle = () => {
        const navRight = document.querySelector('.nav-right');
        const navLinks = document.querySelector('.nav-links');

        if (!navRight || !navLinks) return;

        const themeBtn = document.createElement('button');
        themeBtn.className = 'theme-toggle';
        themeBtn.id = 'themeToggle';
        themeBtn.setAttribute('aria-label', 'Toggle theme');

        const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
        const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

        // Apply theme on load
        const currentTheme = localStorage.getItem('theme') || 'dark';
        if (currentTheme === 'light') {
            document.body.classList.add('light-mode');
            themeBtn.innerHTML = moonIcon;
        } else {
            themeBtn.innerHTML = sunIcon;
        }

        const toggleTheme = () => {
            const isLight = document.body.classList.toggle('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');

            const allToggles = document.querySelectorAll('.theme-toggle');
            allToggles.forEach(btn => {
                btn.innerHTML = isLight ? moonIcon : sunIcon;
            });
        };

        themeBtn.addEventListener('click', toggleTheme);
        navRight.insertBefore(themeBtn, menuToggle);

        // Sidebar version
        const sidebarThemeBtn = themeBtn.cloneNode(true);
        sidebarThemeBtn.id = 'themeToggleSidebar';
        sidebarThemeBtn.addEventListener('click', toggleTheme);
        navLinks.appendChild(sidebarThemeBtn);
    };

    initThemeToggle();

    // Testimonials Carousel Logic
    const initTestimonialsCarousel = () => {
        const carousel = document.querySelector('.testimonials-carousel');
        if (!carousel) return;

        const track = carousel.querySelector('.carousel-track');
        const cards = Array.from(track.querySelectorAll('.testimonial-card'));
        const prevBtn = carousel.querySelector('.carousel-btn-prev');
        const nextBtn = carousel.querySelector('.carousel-btn-next');
        const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));

        let currentIndex = 0;
        let autoPlayInterval;

        const updateCarousel = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;
            cards.forEach((card, i) => {
                i === index ? card.classList.add('active') : card.classList.remove('active');
            });
            dots.forEach((dot, i) => {
                i === index ? dot.classList.add('active') : dot.classList.remove('active');
            });
            currentIndex = index;
        };

        const goToNext = () => updateCarousel((currentIndex + 1) % cards.length);
        const goToPrev = () => updateCarousel((currentIndex - 1 + cards.length) % cards.length);

        if (nextBtn) nextBtn.addEventListener('click', () => { goToNext(); resetAutoPlay(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { goToPrev(); resetAutoPlay(); });
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => { updateCarousel(index); resetAutoPlay(); });
        });

        const startAutoPlay = () => autoPlayInterval = setInterval(goToNext, 5000);
        const stopAutoPlay = () => { if (autoPlayInterval) clearInterval(autoPlayInterval); };
        const resetAutoPlay = () => { stopAutoPlay(); startAutoPlay(); };

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') { goToPrev(); resetAutoPlay(); }
            else if (e.key === 'ArrowRight') { goToNext(); resetAutoPlay(); }
        });

        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);

        startAutoPlay();
        updateCarousel(0);
    };

    initTestimonialsCarousel();
});

