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
            // Update track position
            track.style.transform = `translateX(-${index * 100}%)`;

            // Update active card
            cards.forEach((card, i) => {
                if (i === index) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            });

            // Update dots
            dots.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });

            currentIndex = index;
        };

        const goToNext = () => {
            const nextIndex = (currentIndex + 1) % cards.length;
            updateCarousel(nextIndex);
        };

        const goToPrev = () => {
            const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
            updateCarousel(prevIndex);
        };

        // Button event listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            goToNext();
            resetAutoPlay();
        });

        if (prevBtn) prevBtn.addEventListener('click', () => {
            goToPrev();
            resetAutoPlay();
        });

        // Dot event listeners
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateCarousel(index);
                resetAutoPlay();
            });
        });

        // Auto-play functionality
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(goToNext, 5000); // Change slide every 5 seconds
        };

        const stopAutoPlay = () => {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        };

        const resetAutoPlay = () => {
            stopAutoPlay();
            startAutoPlay();
        };

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                goToPrev();
                resetAutoPlay();
            } else if (e.key === 'ArrowRight') {
                goToNext();
                resetAutoPlay();
            }
        });

        // Pause on hover
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);

        // Start auto-play
        startAutoPlay();

        // Initialize first card as active
        updateCarousel(0);
    };

    // Initialize carousel
    initTestimonialsCarousel();
});

