// ==================== CINEMATIC PORTFOLIO ANIMATIONS ==================== 
// GSAP with ScrollTrigger for scroll-based animations, custom cursor morphing, and cinematic motion design

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ==================== CUSTOM CURSOR ==================== 
class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.ring = document.querySelector('.cursor-ring');
        this.x = 0;
        this.y = 0;
        this.followers = 5;
        this.isActive = false;
        
        this.init();
    }

    init() {
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            this.x = e.clientX;
            this.y = e.clientY;
            
            // Update cursor position
            gsap.to(this.cursor, {
                x: this.x,
                y: this.y,
                duration: 0.1,
                overwrite: 'auto'
            });
            
            // Update ring with slight delay for trailing effect
            gsap.to(this.ring, {
                x: this.x,
                y: this.y,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        });

        // Hide default cursor
        document.body.style.cursor = 'none';

        // Interactive elements
        this.setupInteractiveElements();
    }

    setupInteractiveElements() {
        // Interactive selectors that trigger cursor state change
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

        const interactiveElements = document.querySelectorAll(
            interactiveSelectors.join(', ')
        );

        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', () => this.activate());
            el.addEventListener('mouseleave', () => this.deactivate());
        });

        // Text interaction
        const textElements = document.querySelectorAll('.section-title, h1, h3, .card-title');
        textElements.forEach((el) => {
            el.addEventListener('mouseenter', () => this.textMode());
            el.addEventListener('mouseleave', () => this.deactivate());
        });
    }

    activate() {
        this.isActive = true;
        gsap.to(this.ring, {
            scale: 1.5,
            borderColor: '#ffffff',
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    deactivate() {
        this.isActive = false;
        gsap.to(this.ring, {
            scale: 1,
            borderColor: '#00d4ff',
            duration: 0.3,
            ease: 'power2.out'
        });
        this.ring.classList.remove('active', 'text');
    }

    textMode() {
        this.ring.classList.add('text');
        gsap.to(this.ring, {
            scale: 2,
            borderColor: '#00d4ff',
            opacity: 0.3,
            duration: 0.3,
            ease: 'power2.out'
        });
    }
}

// ==================== PAGE LOAD ANIMATION ==================== 
function initPageLoad() {
    const tl = gsap.timeline();

    // Fade in title words with staggered animation
    const titleWords = document.querySelectorAll('.split-text');
    
    // Create inner spans for animation
    titleWords.forEach((word) => {
        word.innerHTML = `<span class="split-text-inner">${word.textContent}</span>`;
    });

    const titleInners = document.querySelectorAll('.split-text-inner');

    tl.to(titleInners, {
        duration: 0.8,
        y: 0,
        stagger: 0.1,
        ease: 'power4.out'
    }, 0.3);

    // Fade in subtitle
    tl.to('.hero-subtitle p', {
        duration: 1,
        opacity: 1,
        ease: 'power2.out'
    }, 0.3);

    // Start scroll indicator animation
    tl.to('.hero-scroll-indicator', {
        duration: 1,
        opacity: 1,
        ease: 'power2.out'
    }, 0.5);

    return tl;
}

// ==================== SCROLL ANIMATIONS ==================== 
function initScrollAnimations() {
    // Update progress bar on scroll
    gsap.to('.progress-percentage', {
        textContent: Math.round(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100),
        duration: 0.3,
        snap: { textContent: 10 },
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            markers: false
        }
    });

    // About cards animation - staggered fade in on scroll
    const aboutCards = gsap.utils.toArray('.about-card');
    aboutCards.forEach((card) => {
        gsap.from(card, {
            duration: 1,
            opacity: 0,
            y: 50,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Work cards animation
    const workCards = gsap.utils.toArray('.work-card');
    workCards.forEach((card, index) => {
        gsap.from(card, {
            duration: 1,
            opacity: 0,
            y: 60,
            rotation: -5,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 30%',
                scrub: 1.5,
                markers: false
            }
        });
    });

    // Timeline items alternating animation
    const timelineItems = gsap.utils.toArray('.timeline-item');
    timelineItems.forEach((item) => {
        gsap.from(item, {
            duration: 1,
            opacity: 0,
            x: item.offsetLeft > window.innerWidth / 2 ? 100 : -100,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                end: 'top 25%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Testimonial cards animation
    const testimonialCards = gsap.utils.toArray('.testimonial-card');
    testimonialCards.forEach((card) => {
        gsap.from(card, {
            duration: 1,
            opacity: 0,
            scale: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 20%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Section titles scroll animation
    const sectionTitles = gsap.utils.toArray('.section-title');
    sectionTitles.forEach((title) => {
        const titleWords = title.querySelectorAll('.split-text') || [title];
        
        gsap.from(title, {
            duration: 1,
            opacity: 0,
            y: 30,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                end: 'top 40%',
                scrub: 1,
                markers: false
            }
        });
    });

    // Parallax background effect on work section
    gsap.set('.work::before', { y: 0 });
    gsap.to('.work::before', {
        y: -100,
        scrollTrigger: {
            trigger: '.work',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
            markers: false
        }
    });

    // Parallax on skills section
    gsap.set('.skills::before', { y: 0 });
    gsap.to('.skills::before', {
        y: 100,
        scrollTrigger: {
            trigger: '.skills',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
            markers: false
        }
    });

    // Image scale on scroll
    const workImages = gsap.utils.toArray('.placeholder-image');
    workImages.forEach((img) => {
        gsap.from(img, {
            duration: 1.5,
            scale: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: img,
                start: 'top 80%',
                end: 'top 30%',
                scrub: 1,
                markers: false
            }
        });
    });
}

// ==================== NAVIGATION ANIMATION ==================== 
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    // Smooth scroll to sections
    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Remove active class from all links
                navLinks.forEach((l) => l.classList.remove('active'));
                link.classList.add('active');

                // Smooth scroll with GSAP
                gsap.to(window, {
                    scrollTo: {
                        y: targetSection,
                        offsetY: 70
                    },
                    duration: 1.5,
                    ease: 'power3.inOut'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';

        const sections = ['home', 'about', 'work', 'skills', 'testimonials', 'contact'];
        
        sections.forEach((sectionId) => {
            const section = document.getElementById(sectionId);
            if (section) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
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

// ==================== HOVER ANIMATIONS ==================== 
function initHoverAnimations() {
    // Work card hover animation
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach((card) => {
        card.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.4,
                y: -15,
                boxShadow: '0 30px 60px rgba(0, 212, 255, 0.2)',
                ease: 'power2.out'
            });
            
            gsap.to(this.querySelector('.placeholder-image'), {
                duration: 0.6,
                scale: 1.1,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.4,
                y: 0,
                boxShadow: 'none',
                ease: 'power2.out'
            });

            gsap.to(this.querySelector('.placeholder-image'), {
                duration: 0.6,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });

    // About card hover
    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach((card) => {
        card.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.3,
                y: -10,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                ease: 'power2.out'
            });
        });
    });

    // Social link hover animation
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link) => {
        link.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.2,
                rotation: 10,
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

    // Info link underline animation
    const infoLinks = document.querySelectorAll('.info-link');
    infoLinks.forEach((link) => {
        link.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.3,
                paddingRight: 10,
                ease: 'power2.out'
            });
        });

        link.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.3,
                paddingRight: 0,
                ease: 'power2.out'
            });
        });
    });
}

// ==================== INTERSECTION OBSERVER FOR SCROLL PERFORMANCE ==================== 
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    // Observe all cards and content blocks
    document.querySelectorAll('.about-card, .work-card, .testimonial-card, .timeline-item').forEach((el) => {
        observer.observe(el);
    });
}

// ==================== WINDOW RESIZE HANDLER ==================== 
function handleResize() {
    let resizeTimer;
    
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        
        resizeTimer = setTimeout(() => {
            // Refresh ScrollTrigger calculations
            ScrollTrigger.getAll().forEach(trigger => trigger.refresh());
        }, 250);
    });
}

// ==================== INITIALIZE ALL ANIMATIONS ==================== 
function initializeAnimations() {
    // Initialize custom cursor first
    const cursor = new CustomCursor();
    
    // Initialize page load animations
    initPageLoad();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize hover animations
    initHoverAnimations();
    
    // Initialize intersection observer
    initIntersectionObserver();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Handle window resize
    handleResize();

    // Refresh ScrollTrigger after all animations are set
    ScrollTrigger.refresh();
}

// ==================== DOM READY ==================== 
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all DOM elements are fully rendered
    setTimeout(() => {
        initializeAnimations();
    }, 100);
});

// Refresh ScrollTrigger on window load (images, fonts loaded)
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// ==================== ANIMATION TIMING REFERENCE ==================== 
/*
 * EASING FUNCTIONS USED:
 * - power2.out: Smooth deceleration, used for text reveals and card animations
 * - power3.out: More pronounced deceleration, used for larger movements
 * - power4.out: Strong deceleration, used for hero title animation
 * - back.out: Elastic bounce effect, used for social links
 * - power2.inOut: Symmetrical easing, used for page scroll
 *
 * SCROLL DURATION:
 * - scrub: 1-1.5 means animation is synced with scroll at 1-1.5s delay
 * - Stagger: 0.1s between each card for cascading effect
 *
 * CURSOR BEHAVIOR:
 * - Main cursor: 0.1s linear follow (low latency)
 * - Ring cursor: 0.3s ease out follow (smooth trail)
 * - Activation: 0.3s scale/color change on interactive elements
 *
 * PERFORMANCE NOTES:
 * - Using transform and opacity only (GPU accelerated)
 * - RequestAnimationFrame handled by GSAP
 * - ScrollTrigger uses passive event listeners
 * - Stagger delays for cascade animations
 * - Early termination of animations on new gestures
 */
