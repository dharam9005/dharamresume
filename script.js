/* ============================================
   THE WORLD OF DHARMENDER — JavaScript
   ============================================ */

// === LOADING SCREEN ===
(function () {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-text">INITIALIZING</div>
        <div class="loader-bar"><div class="loader-fill"></div></div>
    `;
    document.body.prepend(loader);

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 500);
        }, 1600);
    });
})();

// === CURSOR GLOW ===
const cursorGlow = document.getElementById('cursorGlow');
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// === PARTICLE CANVAS (Hero Background) ===
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '0, 240, 255' : '123, 47, 247';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.fill();
    }
}

const particleCount = Math.min(120, Math.floor(window.innerWidth / 10));
const particles = Array.from({ length: particleCount }, () => new Particle());

let mouse = { x: null, y: null };
canvas.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.update();
        p.draw();

        // Connect nearby particles with lines
        for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.08 * (1 - dist / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }

        // Mouse interaction — attract nearby particles
        if (mouse.x && mouse.y) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.15 * (1 - dist / 200)})`;
                ctx.lineWidth = 0.8;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

// === TYPEWRITER EFFECT ===
const typewriterEl = document.getElementById('typewriter');
const phrases = [
    'AI/ML Engineer',
    'Deep Learning Enthusiast',
    'NLP & LLM Explorer',
    'Python Developer',
    'Building Intelligent Systems',
    'Transformer Architectures',
    'Full-Stack AI Builder'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 80;

function typewrite() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
    } else {
        typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 400;
    }

    setTimeout(typewrite, typeSpeed);
}

typewrite();

// === NAVIGATION ===
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Scroll effect on nav
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.dataset.section === id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// === SCROLL REVEAL ANIMATIONS ===
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, parseInt(delay));
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// === SKILL BARS ANIMATION ===
const skillBars = document.querySelectorAll('.skill-bar');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.dataset.width;
            bar.style.setProperty('--bar-width', width + '%');
            setTimeout(() => bar.classList.add('animated'), 200);
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// === CGPA BAR ANIMATION ===
const cgpaFill = document.querySelector('.cgpa-fill');

if (cgpaFill) {
    const cgpaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('animated'), 300);
                cgpaObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    cgpaObserver.observe(cgpaFill);
}

// === COUNTER ANIMATION ===
const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            let current = 0;
            const increment = target / 60;
            const suffix = el.closest('.stat-item').querySelector('.stat-label').textContent.includes('%') ? '' : '+';

            function updateCounter() {
                current += increment;
                if (current < target) {
                    el.textContent = Math.ceil(current) + suffix;
                    requestAnimationFrame(updateCounter);
                } else {
                    el.textContent = target + suffix;
                }
            }

            updateCounter();
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

// === TILT EFFECT ON PROJECT CARDS ===
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// === SMOOTH ANCHOR SCROLLING ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// === PARALLAX EFFECT ON SECTION BG TEXT ===
window.addEventListener('scroll', () => {
    const bgTexts = document.querySelectorAll('.section-bg-text');
    bgTexts.forEach(text => {
        const section = text.parentElement;
        const rect = section.getBoundingClientRect();
        const scrollPercent = rect.top / window.innerHeight;
        text.style.transform = `translate(-50%, -50%) translateY(${scrollPercent * 50}px)`;
    });
});

// === STARFIELD IN HERO ===
(function createStars() {
    const hero = document.querySelector('.hero');
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        star.style.setProperty('--delay', (Math.random() * 3) + 's');
        star.style.width = (Math.random() * 2 + 1) + 'px';
        star.style.height = star.style.width;
        hero.appendChild(star);
    }
})();

// === MAGNETIC EFFECT ON BUTTONS ===
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// === SKILL TAG RANDOM COLOR PULSE ===
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        const colors = ['#00f0ff', '#7b2ff7', '#ff2d75', '#00ff88', '#ffaa00'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        tag.style.borderColor = color;
        tag.style.color = color;
        tag.style.boxShadow = `0 0 15px ${color}40`;
    });

    tag.addEventListener('mouseleave', () => {
        tag.style.borderColor = '';
        tag.style.color = '';
        tag.style.boxShadow = '';
    });
});

// === CONTACT CARD RIPPLE EFFECT ===
document.querySelectorAll('.contact-card').forEach(card => {
    card.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(0, 240, 255, 0.3);
            width: 10px;
            height: 10px;
            left: ${e.clientX - rect.left}px;
            top: ${e.clientY - rect.top}px;
            animation: rippleAnim 0.6s ease-out forwards;
            pointer-events: none;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleAnim {
        to {
            width: 300px;
            height: 300px;
            margin-left: -150px;
            margin-top: -150px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// === PAGE VISIBILITY — PAUSE HEAVY ANIMATIONS WHEN TAB IS HIDDEN ===
let animationRunning = true;
document.addEventListener('visibilitychange', () => {
    animationRunning = !document.hidden;
});

console.log('%c Welcome to the World of Dharmender! ',
    'background: linear-gradient(135deg, #00f0ff, #7b2ff7); color: #0a0a1a; font-size: 16px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%c AI/ML Engineer | Deep Learning | NLP & LLMs',
    'color: #00f0ff; font-size: 12px;');
