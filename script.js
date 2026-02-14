/* ═══════════════════════════════════════════════════
   💕 VALENTINE'S DAY - INTERACTIVE MAGIC
   For Mira 🍓❤️
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initFloatingElements();
    initScrollReveal();
    initScrollToTop();
    initCursorHearts();
    initSmoothScroll();
});

/* ─── GLOWING PARTICLES ──────────────────────── */
function initParticles() {
    const container = document.getElementById('particles-container');
    const count = 30;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 8 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 6 + 5) + 's';

        // Randomize colors between pink and red tones
        const colors = [
            'rgba(233,30,99,0.25)',
            'rgba(244,143,177,0.3)',
            'rgba(252,228,236,0.4)',
            'rgba(248,187,208,0.35)',
            'rgba(183,110,121,0.2)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = `radial-gradient(circle, ${color}, transparent)`;

        container.appendChild(particle);
    }
}

/* ─── FLOATING STRAWBERRIES & HEARTS ─────────── */
function initFloatingElements() {
    const container = document.getElementById('floating-elements');
    const emojis = ['🍓', '❤️', '💕', '🌹', '💗', '🍓', '🩷', '🎀', '🍓', '❤️'];

    function createFloatingItem() {
        const item = document.createElement('div');
        item.classList.add('float-item');
        item.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        item.style.left = Math.random() * 100 + '%';
        item.style.fontSize = (Math.random() * 18 + 14) + 'px';

        const duration = Math.random() * 8 + 8;
        item.style.animationDuration = duration + 's';
        item.style.opacity = Math.random() * 0.4 + 0.2;

        container.appendChild(item);

        // Remove after animation completes
        setTimeout(() => {
            item.remove();
        }, duration * 1000);
    }

    // Create initial batch
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createFloatingItem(), Math.random() * 3000);
    }

    // Continue creating
    setInterval(createFloatingItem, 2000);
}

/* ─── SCROLL REVEAL ANIMATION ────────────────── */
function initScrollReveal() {
    const elements = document.querySelectorAll('[data-aos], .memory-card, .reason-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animations
                const el = entry.target;
                const delay = Array.from(el.parentElement.children).indexOf(el) * 100;
                setTimeout(() => {
                    el.classList.add('visible');
                }, delay);
                observer.unobserve(el);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

/* ─── SCROLL TO TOP BUTTON ───────────────────── */
function initScrollToTop() {
    const btn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ─── CURSOR HEART TRAIL ─────────────────────── */
function initCursorHearts() {
    const hearts = ['❤️', '💕', '💗', '🩷', '🍓'];
    let lastTime = 0;
    const throttle = 120; // ms between hearts

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < throttle) return;
        lastTime = now;

        const heart = document.createElement('div');
        heart.classList.add('cursor-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    });
}

/* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─────────── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ─── MUSIC & WELCOME OVERLAY ────────────────── */
(function initMusic() {
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    const overlay = document.getElementById('welcome-overlay');
    const enterBtn = document.getElementById('enter-btn');

    if (!audio || !musicBtn) return;

    // When user clicks "Open My Heart" → start music & hide overlay
    if (enterBtn && overlay) {
        enterBtn.addEventListener('click', function () {
            audio.play();
            musicBtn.classList.add('playing');
            overlay.classList.add('fade-out');
            setTimeout(() => overlay.remove(), 900);
        });
    }

    // Toggle button: play / pause
    musicBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (audio.paused) {
            audio.play();
            this.classList.add('playing');
        } else {
            audio.pause();
            this.classList.remove('playing');
        }
    });
})();

/* ─── PARALLAX-LIKE EFFECT ON HERO ───────────── */
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-content');
    const scrollY = window.scrollY;

    if (hero && scrollY < window.innerHeight) {
        const moveY = scrollY * 0.3;
        const opacity = 1 - scrollY / window.innerHeight;
        hero.style.transform = `translateY(${moveY}px)`;
        hero.style.opacity = Math.max(opacity, 0);
    }
});

/* ─── LETTER CARD TILT EFFECT ────────────────── */
const letterCard = document.querySelector('.letter-card');
if (letterCard) {
    letterCard.addEventListener('mousemove', (e) => {
        const rect = letterCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -3;
        const rotateY = ((x - centerX) / centerX) * 3;

        letterCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    letterCard.addEventListener('mouseleave', () => {
        letterCard.style.transform = 'rotate(-1deg)';
    });
}
