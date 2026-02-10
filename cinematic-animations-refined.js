// ==================== CINEMATIC PORTFOLIO - REFINED ANIMATIONS ==================== 
// High-end creative developer portfolio with:
// - Fast, smooth animations (0.4s-0.8s range)
// - Custom cursor with text color inversion masking
// - Preloader with circular loading animation
// - Overlapped animations for perceived speed
// - Lerp curve smoothing for fluid motion

gsap.registerPlugin(ScrollTrigger);

// ==================== GLOBAL ANIMATION SETTINGS ==================== 
const ANIMATION_CONFIG = {
    durations: {
        fast: 0.4,      // Initial reveals, text animations
        normal: 0.5,    // Card animations
        slow: 0.7,      // Parallax, large movements
    },
    easing: {
        fast: 'expo.out',           // Aggressive fast easing
        normal: 'power3.out',       // Smooth, snappy
        slow: 'power4.inOut',       // Strong symmetric easing
    },
    stagger: 0.08,                  // 80ms between cascading elements
};

// ==================== PRELOADER SYSTEM ==================== 
class PreloaderManager {
    constructor() {
        this.preloader = document.querySelector('.preloader');
        this.isComplete = false;
    }

    start() {
        // Auto-fade preloader after 2 seconds
        gsap.timeline()
            .to(this.preloader, {
                delay: 2,
                duration: 0.6,
                opacity: 0,
                pointerEvents: 'none',
                ease: 'power2.out'
            })
            .call(() => {
                this.isComplete = true;
                this.preloader.classList.add('fade-out');
            }, null, '<');
    }
}

// ==================== ADVANCED CUSTOM CURSOR ==================== 
class AdvancedCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.ring = document.querySelector('.cursor-ring');
        this.canvas = document.getElementById('cursor-canvas');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        
        // Mouse position with lerp smoothing
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.ringX = 0;
        this.ringY = 0;
        
        // Lerp factor (0-1): higher = snappier, lower = laggier
        this.lerpFactor = 0.25;  // Subtle lag for fluid feel
        this.ringLerpFactor = 0.15;  // Ring moves slower for trailing effect
        
        this.isActive = false;
        this.isTextMode = false;
        
        // Setup canvas
        this.setupCanvas();
        this.init();
    }

    setupCanvas() {
        if (!this.canvas) return;
        
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }

    init() {
        // Hide native cursor
        document.body.style.cursor = 'none';

        // Track mouse
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Reset cursor on scroll (prevents large hover circle from staying visible)
        document.addEventListener('scroll', () => {
            this.deactivate();
        }, { passive: true });

        // Animation loop with requestAnimationFrame
        this.animationLoop();

        // Setup interactive elements
        this.setupInteractiveElements();
    }

    animationLoop() {
        // Lerp (linear interpolation) for smooth cursor following
        this.cursorX += (this.mouseX - this.cursorX) * this.lerpFactor;
        this.cursorY += (this.mouseY - this.cursorY) * this.lerpFactor;
        
        this.ringX += (this.mouseX - this.ringX) * this.ringLerpFactor;
        this.ringY += (this.mouseY - this.ringY) * this.ringLerpFactor;

        // Update cursor position
        gsap.set(this.cursor, {
            x: this.cursorX,
            y: this.cursorY
        });

        gsap.set(this.ring, {
            x: this.ringX,
            y: this.ringY
        });

        // Apply magnifying glass effect if in text mode
        if (this.isTextMode) {
            this.applyMagnifyingGlassEffect();
        } else if (this.ctx) {
            // Clear canvas when not in text mode
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }

        requestAnimationFrame(() => this.animationLoop());
    }

    applyMagnifyingGlassEffect() {
        // Draw glow effect on canvas
        if (this.ctx) {
            this.drawRadialGlow();
        }

        // Apply magnification to text under cursor
        const titleElement = document.querySelector('.title-primary');
        if (!titleElement) return;

        const textSpans = titleElement.querySelectorAll('.char-span');
            const circleRadius = 60; // match magnifier radius (60px)

        textSpans.forEach((span) => {
            // Get character position
            const rect = span.getBoundingClientRect();
            const charCenterX = rect.left + rect.width / 2;
            const charCenterY = rect.top + rect.height / 2;

            // Calculate distance from cursor to character
            const dx = this.cursorX - charCenterX;
            const dy = this.cursorY - charCenterY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // If within circle radius, magnify and color
            if (distance < circleRadius) {
                // Influence 0..1 (1 at center)
                const influence = Math.max(0, 1 - distance / circleRadius);
                const scale = 1 + (influence * 0.2);  // Scale up to 1.2x

                // Apply styles (smooth in/out handled via CSS transition)
                span.style.color = 'var(--accent)';
                span.style.transform = `scale(${scale})`;
                span.style.transformOrigin = 'center';
                span.style.transition = 'color 0.3s ease, transform 0.3s ease';
            } else {
                // Outside circle - revert to normal
                span.style.color = 'var(--secondary)';
                span.style.transform = 'scale(1)';
                span.style.transition = 'color 0.3s ease, transform 0.3s ease';
            }
        });
    }

    drawRadialGlow() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const radius = 150;

        // Create radial gradient glow
        const gradient = this.ctx.createRadialGradient(
            this.cursorX, this.cursorY, 0,
            this.cursorX, this.cursorY, radius
        );
        gradient.addColorStop(0, 'rgba(255, 106, 0, 0.4)');
        gradient.addColorStop(0.5, 'rgba(255, 106, 0, 0.15)');
        gradient.addColorStop(1, 'rgba(255, 106, 0, 0)');
        
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.arc(this.cursorX, this.cursorY, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = gradient;
        this.ctx.fill();

        // Draw bright orange ring outline
        this.ctx.strokeStyle = 'rgba(255, 106, 0, 1)';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        this.ctx.restore();
    }

    setupInteractiveElements() {
        // Link/button hover - slightly magnetic
        const interactiveSelectors = [
            'a',
            'button',
            '.work-card',
            '.about-card',
            '.testimonial-card',
            '.timeline-content',
            '.social-link',
            '.info-link',
            '.nav-link'
        ];

        document.querySelectorAll(interactiveSelectors.join(', ')).forEach((el) => {
            el.addEventListener('mouseenter', () => this.activate());
            el.addEventListener('mouseleave', () => this.deactivate());
        });

        // Text hover - large ring with color inversion (HERO TITLE ONLY)
        const textElements = document.querySelectorAll('.title-primary');
        textElements.forEach((el) => {
            el.addEventListener('mouseenter', () => this.textMode());
            el.addEventListener('mouseleave', () => this.deactivate());
        });
    }

    activate() {
        this.isActive = true;
        this.isTextMode = false;
        this.ring.classList.add('active');
        this.ring.classList.remove('text');
    }

    deactivate() {
        this.isActive = false;
        this.isTextMode = false;
        this.ring.classList.remove('active', 'text');
        
        // Restore original text styling
        const titleElement = document.querySelector('.title-primary');
        if (titleElement) {
            const textSpans = titleElement.querySelectorAll('.char-span');
            textSpans.forEach((span) => {
                span.style.color = 'var(--secondary)';
                span.style.transform = 'scale(1)';
                span.style.transition = 'color 0.3s ease, transform 0.3s ease';
            });
        }
        
        // Clear canvas immediately when deactivating
        if (this.canvas && this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.canvas.classList.remove('active');
        }
    }

    textMode() {
        this.isTextMode = true;
        this.ring.classList.remove('active', 'text');
        
        // Split title into individual character spans for magnifying glass effect
        const titleElement = document.querySelector('.title-primary');
        if (titleElement && !titleElement.querySelector('.char-span')) {
            this.splitTextIntoCharacters(titleElement);
        }
        
        // Activate canvas for glow effect
        if (this.canvas) {
            this.canvas.classList.add('active');
        }
    }

    splitTextIntoCharacters(element) {
        // Split all text nodes into individual character spans
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        const nodesToReplace = [];
        let node;
        while (node = walker.nextNode()) {
            if (node.textContent.trim()) {
                nodesToReplace.push(node);
            }
        }

        nodesToReplace.forEach((textNode) => {
            const fragment = document.createDocumentFragment();
            const text = textNode.textContent;

            for (let char of text) {
                const span = document.createElement('span');
                span.className = 'char-span';
                span.textContent = char;
                fragment.appendChild(span);
            }

            textNode.parentNode.replaceChild(fragment, textNode);
        });
    }
}

// ==================== PAGE LOAD ANIMATION (Auto-plays after preloader) ==================== 
function initPageLoad() {
    // Auto-plays after 2.6s (preloader 2s + fade 0.6s)
    const tl = gsap.timeline({
        delay: 2.6
    });

    // Split text into individual letter spans
    const titleWords = document.querySelectorAll('.split-text');
    
    titleWords.forEach((word) => {
        word.innerHTML = `<span class="split-text-inner">${word.textContent}</span>`;
    });

    const titleInners = document.querySelectorAll('.split-text-inner');

    // Hero title animation
    tl.from(titleInners, {
        duration: ANIMATION_CONFIG.durations.fast,
        y: 100,
        opacity: 0,
        stagger: ANIMATION_CONFIG.stagger,
        ease: ANIMATION_CONFIG.easing.slow
    }, 0);

    // Subtitle fade - overlapped with title
    tl.to('.hero-subtitle p', {
        duration: ANIMATION_CONFIG.durations.normal,
        opacity: 1,
        ease: ANIMATION_CONFIG.easing.normal
    }, 0.15);

    // Scroll indicator - fades in and starts floating
    tl.to('.hero-scroll-indicator', {
        duration: ANIMATION_CONFIG.durations.normal,
        opacity: 1,
        ease: ANIMATION_CONFIG.easing.normal
    }, 0.2);

    // After intro plays, enable float animation on scroll indicator
    tl.call(() => {
        const scrollIndicator = document.querySelector('.hero-scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.style.animation = 'float 3s ease-in-out infinite';
        }
    });

    return tl;
}

// ==================== SCROLL ANIMATIONS (Optimized) ==================== 
function initScrollAnimations() {
    // Update progress bar on scroll
    gsap.to('.progress-percentage', {
        textContent: Math.round(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100),
        duration: 0.2,
        snap: { textContent: 10 },
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,  // Faster scrub (was 1)
            markers: false
        }
    });

    // About cards - faster animation (0.5s), overlap for cascade
    const aboutCards = gsap.utils.toArray('.about-card');
    aboutCards.forEach((card, i) => {
        gsap.from(card, {
            duration: ANIMATION_CONFIG.durations.normal,
            opacity: 0,
            y: 40,
            ease: ANIMATION_CONFIG.easing.normal,
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 30%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Work cards - optimized (0.5s), faster scrub
    const workCards = gsap.utils.toArray('.work-card');
    workCards.forEach((card, index) => {
        gsap.from(card, {
            duration: ANIMATION_CONFIG.durations.normal,
            opacity: 0,
            y: 50,
            rotation: -3,
            ease: ANIMATION_CONFIG.easing.normal,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 30%',
                scrub: 1.2,  // Faster (was 1.5)
                markers: false
            }
        });
    });

    // Timeline items - faster reveal
    const timelineItems = gsap.utils.toArray('.timeline-item');
    timelineItems.forEach((item) => {
        gsap.from(item, {
            duration: ANIMATION_CONFIG.durations.normal,
            opacity: 0,
            x: item.offsetLeft > window.innerWidth / 2 ? 60 : -60,
            ease: ANIMATION_CONFIG.easing.normal,
            scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                end: 'top 25%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Testimonial cards - scale animation
    const testimonialCards = gsap.utils.toArray('.testimonial-card');
    testimonialCards.forEach((card) => {
        gsap.from(card, {
            duration: ANIMATION_CONFIG.durations.normal,
            opacity: 0,
            scale: 0.95,
            ease: ANIMATION_CONFIG.easing.normal,
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Section titles - faster reveal
    const sectionTitles = gsap.utils.toArray('.section-title');
    sectionTitles.forEach((title) => {
        gsap.from(title, {
            duration: ANIMATION_CONFIG.durations.fast,
            opacity: 0,
            y: 25,
            ease: ANIMATION_CONFIG.easing.fast,
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                end: 'top 50%',
                scrub: 0.8,
                markers: false
            }
        });
    });

    // Parallax background - faster (0.8s scrub)
    gsap.set('.work::before', { y: 0 });
    gsap.to('.work::before', {
        y: -80,
        scrollTrigger: {
            trigger: '.work',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,  // Faster (was 2)
            markers: false
        }
    });

    // Image scaling - optimized
    const workImages = gsap.utils.toArray('.placeholder-image');
    workImages.forEach((img) => {
        gsap.from(img, {
            duration: ANIMATION_CONFIG.durations.slow,
            scale: 1.1,
            ease: ANIMATION_CONFIG.easing.normal,
            scrollTrigger: {
                trigger: img,
                start: 'top 80%',
                end: 'top 30%',
                scrub: 0.8,
                markers: false
            }
        });
    });
}

// ==================== NAVIGATION ANIMATIONS ==================== 
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                navLinks.forEach((l) => l.classList.remove('active'));
                link.classList.add('active');

                // Faster scroll animation (0.8s, was 1.5s)
                gsap.to(window, {
                    scrollTo: {
                        y: targetSection,
                        offsetY: 70
                    },
                    duration: ANIMATION_CONFIG.durations.slow,
                    ease: ANIMATION_CONFIG.easing.slow
                });
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = ['home', 'about', 'work', 'skills', 'testimonials', 'contact'];
        
        sections.forEach((sectionId) => {
            const section = document.getElementById(sectionId);
            if (section) {
                const sectionTop = section.offsetTop;
                if (scrollY >= sectionTop - 200) {
                    current = sectionId;
                }
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== HOVER ANIMATIONS (Faster) ==================== 
function initHoverAnimations() {
    // Work card hover - faster (0.3s)
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach((card) => {
        card.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.3,
                y: -12,
                boxShadow: '0 30px 60px rgba(255, 106, 0, 0.2)',
                ease: ANIMATION_CONFIG.easing.fast
            });
            
            gsap.to(this.querySelector('.placeholder-image'), {
                duration: 0.4,
                scale: 1.08,
                ease: ANIMATION_CONFIG.easing.normal
            });
        });

        card.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                boxShadow: 'none',
                ease: ANIMATION_CONFIG.easing.fast
            });

            gsap.to(this.querySelector('.placeholder-image'), {
                duration: 0.4,
                scale: 1,
                ease: ANIMATION_CONFIG.easing.normal
            });
        });
    });

    // About card hover
    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach((card) => {
        card.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.25,
                y: -8,
                ease: ANIMATION_CONFIG.easing.fast
            });
        });

        card.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.25,
                y: 0,
                ease: ANIMATION_CONFIG.easing.fast
            });
        });
    });

    // Social link hover - bouncy
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link) => {
        link.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.15,
                rotation: 8,
                ease: 'back.out'
            });
        });

        link.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                rotation: 0,
                ease: 'back.out'
            });
        });
    });

    // Info link animation
    const infoLinks = document.querySelectorAll('.info-link');
    infoLinks.forEach((link) => {
        link.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.2,
                paddingRight: 8,
                ease: ANIMATION_CONFIG.easing.fast
            });
        });

        link.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.2,
                paddingRight: 0,
                ease: ANIMATION_CONFIG.easing.fast
            });
        });
    });
}

// ==================== INITIALIZATION ==================== 
document.addEventListener('DOMContentLoaded', () => {
    // Initialize preloader manager
    const preloaderManager = new PreloaderManager();
    window.preloaderManager = preloaderManager;
    
    // Start preloader auto-fade sequence
    preloaderManager.start();
    
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        // Initialize advanced cursor
        const cursor = new AdvancedCursor();
        
        // Initialize animations with preloader delay
        initPageLoad();
        initNavigation();
        initHoverAnimations();
        initScrollAnimations();
        
        // Refresh ScrollTrigger
        ScrollTrigger.refresh();
    }, 100);
});

// Refresh on load
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// ==================== ANIMATION CONFIGURATION REFERENCE ==================== 
/*
 * ANIMATION SPEED PROFILE:
 * - Fast: 0.4s (text reveals, quick interactions)
 * - Normal: 0.5s (card animations, standard transitions)
 * - Slow: 0.7s (parallax, large movements, page scrolls)
 *
 * EASING CURVES:
 * - expo.out: Aggressive fast deceleration (text reveals)
 * - power3.out: Smooth, snappy deceleration (card animations)
 * - power4.inOut: Strong symmetric easing (page navigation)
 *
 * CURSOR BEHAVIOR:
 * - Lerp smoothing: 0.25 for cursor, 0.15 for ring (fluid trailing)
 * - Text mode: Ring grows to 140px with color inversion mask
 * - Active mode: Ring scales to 70px on link hover
 *
 * SCROLL PERFORMANCE:
 * - Scrub values: 0.8-1.5 (was 1-2, now snappier)
 * - Stagger: 0.08s between cascading elements
 * - Overlapped animations for perceived speed increase
 */
