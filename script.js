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
    }, 20);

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

    // --- 3. CUSTOM CURSOR & MAGNETISM ---
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    const magnets = document.querySelectorAll('.magnetic');
    const imgs = document.querySelectorAll('.magnetic-img');

    window.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        
        outline.animate({
            left: `${x}px`,
            top: `${y}px`
        }, { duration: 500, fill: "forwards" });
    });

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

    // --- 4. PARALLAX ---
    const parallaxImg = document.querySelector('.parallax-wrap img');
    window.addEventListener('scroll', () => {
        const scroll = window.pageYOffset;
        if(parallaxImg) parallaxImg.style.transform = `translateY(${scroll * 0.2}px)`;
    });

    // --- 5. SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- 6. SCROLL OBSERVER (FOR FEEDBACK FORM) ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 7. FORM SUBMISSION ANIMATION ---
    const form = document.getElementById('feedbackForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.submit-btn');
            const btnTxt = btn.querySelector('.btn-txt');
            const status = document.getElementById('formStatus');

            // Animation Start
            btn.classList.add('loading');
            btnTxt.innerText = "TRANSMITTING...";
            
            // Simulate 1.5s Server Request
            setTimeout(() => {
                btn.classList.remove('loading');
                btn.style.background = "#2ea44f"; // Success Color
                btn.style.color = "#fff";
                btnTxt.innerText = "SUCCESS";
                status.innerText = "Data logged. Thank you.";
                form.reset();

                // Reset Button after 3s
                setTimeout(() => {
                    btn.style.background = "";
                    btn.style.color = "";
                    btnTxt.innerText = "TRANSMIT DATA";
                    status.innerText = "";
                }, 3000);
            }, 1500);
        });
    }

});
