document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar sticky and color change
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 3. Parallax Effect on Hero Image
    window.addEventListener('scroll', () => {
        const heroImg = document.querySelector('.hero img');
        if (heroImg) {
            const scrollValue = window.scrollY;
            heroImg.style.transform = `translateY(${scrollValue * 0.15}px)`;
        }
    });
});
