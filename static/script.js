// ============================================================================
// PREMIUM SAAS LANDING PAGE - ADVANCED INTERACTION SYSTEM
// ============================================================================

class PremiumAnimation {
    constructor() {
        this.particles = [];
        this.mousePos = { x: 0, y: 0 };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initScrollAnimations();
        this.initMouseTracking();
        this.initParallaxEffect();
        this.initButtonAnimations();
        this.initFormInteractions();
        this.initNavbarAnimation();
        this.createParticleSystem();
        this.startAnimationLoop();
    }

    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => this.ready());
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('scroll', () => this.onScroll());
        window.addEventListener('resize', () => this.onResize());
    }

    ready() {
        this.initSmoothScroll();
        this.animateOnLoad();
    }

    // 1. SMOOTH SCROLL WITH EASING
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const element = document.querySelector(href);
                    if (element) {
                        const offsetTop = element.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // 2. SCROLL ANIMATION SYSTEM
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');

                    const children = entry.target.querySelectorAll(
                        '.feature-card, .pricing-card, .testimonial-card'
                    );

                    children.forEach((child, i) => {
                        setTimeout(() => {
                            child.style.animation = 'slide-up-bounce 0.8s ease forwards';
                        }, i * 120);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }

    // 3. ADVANCED MOUSE TRACKING
    onMouseMove(e) {
        this.mousePos.x = e.clientX;
        this.mousePos.y = e.clientY;

        // Enhanced card tracking
        document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) * 0.05;
            const rotateY = (centerX - x) * 0.05;

            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;

            // Glow effect following mouse
            const glowX = (x / rect.width) * 100;
            const glowY = (y / rect.height) * 100;
            card.style.setProperty('--glow-x', glowX + '%');
            card.style.setProperty('--glow-y', glowY + '%');
        });
    }

    // 4. PARALLAX EFFECT
    initParallaxEffect() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-parallax') || 0.5;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });

            // Hero image parallax
            const heroImg = document.querySelector('.hero-image img');
            if (heroImg) {
                const rect = heroImg.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    const movement = (window.innerHeight - rect.top) * 0.15;
                    heroImg.style.transform = `translateY(${movement}px) scale(1.02)`;
                }
            }
        });
    }

    // 5. PREMIUM BUTTON ANIMATIONS
    initButtonAnimations() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-nav, .btn-outline');

        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => this.createRipple(e, btn));
            btn.addEventListener('mouseover', () => this.buttonHoverEffect(btn));
            btn.addEventListener('mouseout', () => this.buttonDefaultEffect(btn));
        });
    }

    createRipple(e, btn) {
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.className = 'ripple';
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple-animation 0.8s ease-out';
        ripple.style.pointerEvents = 'none';

        if (btn.style.position === 'static') {
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
        }

        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 1000);
    }

    buttonHoverEffect(btn) {
        btn.style.transform = 'translateY(-4px) scale(1.02)';
    }

    buttonDefaultEffect(btn) {
        btn.style.transform = '';
    }

    // 6. NAVBAR ANIMATION ON SCROLL
    initNavbarAnimation() {
        let lastScrollTop = 0;
        const navbar = document.querySelector('.glass-nav');

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > 50) {
                navbar.style.boxShadow = '0 10px 40px rgba(0, 217, 255, 0.15)';
                navbar.style.backdropFilter = 'blur(25px)';
                navbar.style.background = 'rgba(10, 14, 39, 0.85)';
            } else {
                navbar.style.boxShadow = '';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.background = 'rgba(10, 14, 39, 0.6)';
            }

            lastScrollTop = scrollTop;
        });
    }

    // 7. FORM INTERACTIONS
    initFormInteractions() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const inputs = form.querySelectorAll('input, textarea');

        inputs.forEach((input, index) => {
            input.addEventListener('focus', () => {
                input.parentElement.style.borderColor = '#00d9ff';
                input.parentElement.style.boxShadow = '0 0 20px rgba(0, 217, 255, 0.3)';
                input.parentElement.style.transform = 'translateY(-2px)';
            });

            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    input.parentElement.style.borderColor = 'rgba(0, 217, 255, 0.1)';
                    input.parentElement.style.boxShadow = '';
                    input.parentElement.style.transform = '';
                }
            });

            input.addEventListener('input', (e) => {
                this.validateInput(input);
            });
        });

        form.addEventListener('submit', (e) => this.submitForm(e, form));
    }

    validateInput(input) {
        const value = input.value.trim();

        if (input.type === 'email') {
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            input.parentElement.style.borderColor = isValid && value ? '#00ff9f' : 'rgba(0, 217, 255, 0.1)';
        } else if (value) {
            input.parentElement.style.borderColor = '#00ff9f';
        }
    }

    async submitForm(e, form) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const statusMsg = document.getElementById('formStatus');
        const submitBtn = form.querySelector('button[type="submit"]');

        if (!name || !email || !message) {
            this.showStatus(statusMsg, '❌ All fields required', '#ff6b6b');
            this.shakeElement(form);
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.showStatus(statusMsg, '❌ Invalid email format', '#ff6b6b');
            document.getElementById('email').parentElement.style.borderColor = '#ff6b6b';
            return;
        }

        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            });

            const result = await response.json();

            if (response.ok) {
                this.showStatus(statusMsg, '✅ ' + result.success, '#00ff9f');
                form.reset();
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Submitted!';
                this.triggerConfetti();
                this.triggerParticles(submitBtn);
            } else {
                this.showStatus(statusMsg, '❌ ' + (result.error || 'Error occurred'), '#ff6b6b');
            }
        } catch (error) {
            this.showStatus(statusMsg, '❌ Network error', '#ff6b6b');
        } finally {
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2500);
        }
    }

    showStatus(element, message, color) {
        element.textContent = message;
        element.style.color = color;
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';

        setTimeout(() => {
            element.style.transition = 'all 0.5s cubic-bezier(0.23, 1, 0.320, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 10);
    }

    shakeElement(element) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                element.style.transform = `translateX(${i % 2 === 0 ? -10 : 10}px)`;
            }, i * 100);
        }
        setTimeout(() => {
            element.style.transform = '';
        }, 300);
    }

    // 8. PARTICLE SYSTEM
    createParticleSystem() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particle-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '1';
        canvas.style.pointerEvents = 'none';
        document.body.appendChild(canvas);

        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resizeCanvas();

        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    triggerParticles(element) {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            const angle = (Math.PI * 2 * i) / 20;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * 5,
                vy: Math.sin(angle) * 5,
                life: 1,
                color: ['#00d9ff', '#667eea', '#f093fb'][Math.floor(Math.random() * 3)]
            });
        }
    }

    triggerConfetti() {
        const colors = ['#00d9ff', '#667eea', '#764ba2', '#f093fb', '#f5576c'];

        for (let i = 0; i < 60; i++) {
            this.particles.push({
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                vx: (Math.random() - 0.5) * 12,
                vy: Math.random() * -10 - 5,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 6 + 4,
                rotation: Math.random() * Math.PI * 2
            });
        }
    }

    startAnimationLoop() {
        setInterval(() => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            this.particles = this.particles.filter(p => p.life > 0);

            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.3;
                p.life -= 0.015;

                this.ctx.globalAlpha = p.life;
                this.ctx.fillStyle = p.color;

                if (p.size) {
                    this.ctx.save();
                    this.ctx.translate(p.x, p.y);
                    this.ctx.rotate(p.rotation || 0);
                    this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                    this.ctx.restore();
                } else {
                    this.ctx.fillRect(p.x, p.y, 8, 8);
                }
            });

            this.ctx.globalAlpha = 1;
        }, 30);
    }

    // 9. PAGE LOAD ANIMATIONS
    animateOnLoad() {
        document.querySelectorAll('.nav-links li').forEach((li, index) => {
            li.style.animation = `slide-up-bounce 0.6s ease ${0.1 * (index + 1)}s backwards`;
        });

        document.querySelector('.logo').style.animation = 'fade-in-scale-smooth 0.6s ease';
    }

    onScroll() {
        // Custom scroll animations can be added here
    }

    onResize() {
        this.resizeCanvas();
    }
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PremiumAnimation();
    });
} else {
    new PremiumAnimation();
}