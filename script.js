document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. COUNTING PRELOADER ---
    const counter = document.querySelector('.counter');
    const overlay = document.querySelector('.loader-overlay');
    let count = 0;

    const interval = setInterval(() => {
        count++;
        counter.innerText = count;
        if (count === 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.body.classList.add('loaded');
                triggerHeroAnimations();
            }, 500);
        }
    }, 20); // Adjust speed here

    function triggerHeroAnimations() {
        const texts = document.querySelectorAll('#hero .reveal-text');
        const meta = document.querySelector('.hero-meta');
        texts.forEach(el => el.parentNode.classList.add('active'));
        meta.classList.add('active');
    }

    // --- 2. DARK MODE TOGGLE ---
    const themeBtn = document.getElementById('themeBtn');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        themeBtn.innerText = document.body.classList.contains('dark-mode') ? "LIGHT MODE" : "DARK MODE";
    });

    // --- 3. CUSTOM CURSOR & MAGNETIC EFFECT ---
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    const magnets = document.querySelectorAll('.magnetic');
    const imgs = document.querySelectorAll('.magnetic-img');

    window.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        
        // Outline lag
        outline.animate({
            left: `${x}px`,
            top: `${y}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Button Magnetism
    magnets.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            document.body.classList.add('hovering');
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
            document.body.classList.remove('hovering');
        });
    });

    // Image Magnetism (Tilt)
    imgs.forEach(img => {
        img.addEventListener('mousemove', (e) => {
            const rect = img.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            img.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = `perspective(1000px) rotateY(0) rotateX(0)`;
        });
    });

    // --- 4. PARALLAX SCROLL ---
    const parallaxImg = document.querySelector('.parallax-wrap img');
    window.addEventListener('scroll', () => {
        const scroll = window.pageYOffset;
        if(parallaxImg) {
            parallaxImg.style.transform = `translateY(${scroll * 0.2}px)`;
        }
    });

    // --- 5. SMOOTH SCROLL ANCHORS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});