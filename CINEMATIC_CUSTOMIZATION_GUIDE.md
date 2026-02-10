# Cinematic Portfolio - Animation Customization Guide

A pixel-accurate recreation of cinematic web design with GSAP animations, custom cursor morphing, and scroll-based effects.

## Overview

This portfolio features:
- **Custom morphing cursor** with scale and color transitions
- **Scroll-triggered animations** using GSAP ScrollTrigger
- **Staggered text reveals** for hero section
- **Parallax background effects** on multiple sections
- **Cinematic easing curves** for smooth motion
- **High-performance animations** using transform and opacity only
- **Responsive design** with mobile optimization

## File Structure

```
cinematic.html                 - Main HTML structure
cinematic-styles.css          - All styling and layout
cinematic-animations.js       - GSAP animations and cursor logic
```

## Quick Start

1. Open `cinematic.html` in a modern browser
2. Animations load automatically on page load
3. Scroll to see scroll-triggered animations
4. Hover over interactive elements to see cursor morph

## Customization Guide

### 1. CURSOR BEHAVIOR

**File:** `cinematic-animations.js` - CustomCursor class

#### Change Cursor Colors

```javascript
// Line in CSS: cinematic-styles.css
:root {
    --accent: #00d4ff;  /* Change this to your color */
}
```

#### Adjust Cursor Ring Size on Hover

```javascript
// In CustomCursor.activate() method
gsap.to(this.ring, {
    scale: 1.5,  // Increase to 2 or 2.5 for larger expansion
    duration: 0.3,
    ease: 'power2.out'
});
```

#### Change Cursor Ring Trail Speed

```javascript
// In CustomCursor.init() - update ring animation
gsap.to(this.ring, {
    x: this.x,
    y: this.y,
    duration: 0.3,  // Increase to 0.5 for slower trail, decrease to 0.1 for snappy
    ease: 'power2.out',
    overwrite: 'auto'
});
```

#### Add Magnetic Effect to Cursor (Optional Enhancement)

```javascript
// Add this method to CustomCursor class
magnetic(element) {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distance = 80; // Pull distance in pixels
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        
        const targetX = centerX + Math.cos(angle) * distance;
        const targetY = centerY + Math.sin(angle) * distance;
        
        gsap.to(element, {
            x: (e.clientX - centerX) * 0.2,
            y: (e.clientY - centerY) * 0.2,
            duration: 0.3
        });
    });
    
    element.addEventListener('mouseleave', () => {
        gsap.to(element, { x: 0, y: 0, duration: 0.3 });
    });
}
```

### 2. SCROLL ANIMATIONS

**File:** `cinematic-animations.js` - initScrollAnimations()

#### Adjust Card Animation Duration

```javascript
gsap.from(card, {
    duration: 1,  // Increase to 1.5 for slower animation, decrease to 0.5 for snappy
    opacity: 0,
    y: 50,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        end: 'top 20%',
        scrub: 1,  // Sync with scroll speed
        markers: false
    }
});
```

#### Adjust Stagger (Delay Between Cards)

```javascript
// For cards that animate in sequence
gsap.to(element, {
    duration: 1,
    opacity: 1,
    y: 0,
    stagger: 0.1,  // Change to 0.2 for more delay, 0.05 for faster
    ease: 'power2.out'
});
```

#### Change Scroll Trigger Start/End Points

```javascript
scrollTrigger: {
    trigger: card,
    start: 'top 80%',  // When animation starts (80% down the viewport)
    end: 'top 20%',    // When animation ends (20% down)
    scrub: 1,          // 1 means 1 second lag behind scroll
    markers: false     // Set to true for debugging
}
```

**Common start/end values:**
- `'top 80%'` - Animation starts when element is 80% visible
- `'top 50%'` - Animation starts at center of viewport
- `'top 0%'` - Animation starts at top of viewport
- Smaller percentage = triggers later during scroll

#### Adjust Parallax Speed

```javascript
gsap.to('.work::before', {
    y: -100,  // Change to -200 for more dramatic parallax
    scrollTrigger: {
        trigger: '.work',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,  // Increase to 3 for slower parallax effect
        markers: false
    }
});
```

### 3. EASING CURVES

**File:** `cinematic-animations.js` - All animation definitions

Common GSAP easing options:

```javascript
// Recommended easing curves:
'power1.out'   // Subtle, minimal easing
'power2.out'   // Smooth deceleration (USED FOR CARDS)
'power3.out'   // Strong deceleration (USED FOR LARGE MOVEMENTS)
'power4.out'   // Very strong (USED FOR HERO TITLE)
'back.out'     // Elastic bounce (USED FOR SOCIAL LINKS)
'elastic.out'  // Bouncy, use sparingly
'circ.out'     // Circular arc easing
'sine.out'     // Smooth sine wave
'quad.out'     // Quadratic (power2 alternative)
'cubic.out'    // Cubic (power3 alternative)
```

**Change easing for a specific animation:**

```javascript
gsap.from(card, {
    duration: 1,
    opacity: 0,
    ease: 'power3.out',  // Change this to 'power2.out' or other values
    scrollTrigger: { ... }
});
```

**In vs Out vs InOut:**
- `.out` - Fast start, slow end (used most)
- `.in` - Slow start, fast end
- `.inOut` - Slow start and end (good for page transitions)

### 4. TITLE ANIMATION TWEAKS

**File:** `cinematic-animations.js` - initPageLoad()

#### Change Hero Title Stagger Delay

```javascript
tl.to(titleInners, {
    duration: 0.8,
    y: 0,
    stagger: 0.1,  // Change to 0.15 for more dramatic cascading
    ease: 'power4.out'
});
```

#### Adjust Title Animation Duration

```javascript
tl.to(titleInners, {
    duration: 0.8,  // Change to 1.2 for slower reveal
    y: 0,
    stagger: 0.1,
    ease: 'power4.out'
});
```

#### Change Title Initial Position

```javascript
// In CSS (cinematic-styles.css), find .split-text-inner:
.split-text-inner {
    transform: translateY(100%);  // Change to 150% for larger drop-in
}
```

### 5. COLOR SCHEME CUSTOMIZATION

**File:** `cinematic-styles.css` - :root variables

```css
:root {
    --primary: #1a1a1a;          /* Background color */
    --secondary: #ffffff;        /* Text color */
    --accent: #00d4ff;           /* Highlight/cursor color */
    --gray-light: #f5f5f5;       /* Light accent */
    --gray-dark: #333333;        /* Dark accent for borders */
}
```

**Example: Change to warm colors**
```css
:root {
    --primary: #1a1410;          /* Dark brown */
    --secondary: #ffffff;
    --accent: #ff6b3d;           /* Warm orange */
    --gray-dark: #3d2817;
}
```

**Example: Change to vibrant purple**
```css
:root {
    --primary: #0a0015;
    --secondary: #ffffff;
    --accent: #a100f2;           /* Purple */
    --gray-dark: #2d1b4e;
}
```

### 6. TIMING CUSTOMIZATION REFERENCE

**Global transition speeds:**

```css
:root {
    --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

Increase all durations by changing:
```javascript
// In cinematic-animations.js
// Change all animation durations consistently
duration: 0.8  // Increase to 1.2 for slower site-wide
```

### 7. SPACING & LAYOUT ADJUSTMENTS

**File:** `cinematic-styles.css`

#### Adjust Section Padding

```css
.about,
.work,
.skills {
    padding: 150px 40px;  /* Change first value for vertical padding */
}

/* For mobile: */
@media (max-width: 768px) {
    .about, .work, .skills {
        padding: 100px 20px;  /* Smaller on mobile */
    }
}
```

#### Adjust Gap Between Cards

```css
.about-grid {
    gap: 40px;  /* Increase to 60px for more space, decrease to 20px for compact */
}
```

#### Adjust Card Hover Elevation

```css
.work-card:hover {
    transform: translateY(-15px);  /* Change to -25px for more lift */
}
```

### 8. NAVIGATION CUSTOMIZATION

**File:** `cinematic-animations.js` - initNavigation()

#### Change Smooth Scroll Speed

```javascript
gsap.to(window, {
    scrollTo: {
        y: targetSection,
        offsetY: 70
    },
    duration: 1.5,  // Increase to 2.5 for slower scroll, decrease to 1 for snappy
    ease: 'power3.inOut'
});
```

#### Change Navigation Active Indicator Offset

```javascript
if (scrollY >= sectionTop - 200) {  // Change 200 to adjust when nav updates
    current = sectionId;
}
```

### 9. PERFORMANCE OPTIMIZATION

**For slower devices or better performance:**

```javascript
// In cinematic-animations.js, reduce stagger:
stagger: 0.05,  // Use smaller stagger values
duration: 0.5,  // Reduce animation duration

// Reduce scrub value for less real-time sync:
scrub: 2,  // Higher value = less frequent updates
```

**For more animations:**

```javascript
// Increase iteration counts and complexity:
stagger: 0.15,  // More cascading
duration: 1.2,  // Longer animations
scrub: 1,  // More responsive to scroll
```

### 10. RESPONSIVE ADJUSTMENTS

**Mobile-specific customization in CSS:**

```css
@media (max-width: 768px) {
    .title-primary {
        font-size: 2.5rem;  /* Reduce title size */
    }
    
    .about-grid {
        gap: 20px;  /* Reduce gap */
    }
}
```

## Animation Property Matrix

| Element | Duration | Easing | Stagger | Scrub | Trigger |
|---------|----------|--------|---------|-------|---------|
| Hero Title | 0.8s | power4.out | 0.1s | N/A | Page load |
| Cards (About) | 1s | power2.out | 0.1s | 1 | top 80% |
| Cards (Work) | 1s | power3.out | 0s | 1.5 | top 85% |
| Timeline | 1s | power3.out | 0s | 1 | top 75% |
| Testimonials | 1s | power2.out | 0s | 1 | top 80% |
| Parallax BG | Continuous | Linear | N/A | 2 | Scroll |

## Browser Compatibility

- **Chrome/Edge:** Full support
- **Firefox:** Full support  
- **Safari:** Full support
- **IE 11:** Not supported (requires polyfills)

## Debugging

Enable ScrollTrigger markers to visualize animations:

```javascript
// In cinematic-animations.js, find any scrollTrigger object and change:
markers: false  // Change to true to see trigger points
```

This will show green and red lines indicating when animations trigger.

## Performance Tips

1. **Use GPU acceleration** - Only animate transform and opacity (already done)
2. **Reduce stagger on mobile** - Use media queries
3. **Lazy load images** - Consider loading project images on demand
4. **Minimize reflows** - Avoid animating width/height, use scale instead
5. **Use will-change sparingly** - Apply only to frequently animated elements

## Examples: Quick Customizations

### Make Everything Faster
```javascript
// Change all "duration: 1" to "duration: 0.5"
// Change all "stagger: 0.1" to "stagger: 0.05"
// Change all "scrub: 1" to "scrub: 2"
```

### Make Cursor More Prominent
```javascript
// In CSS, increase cursor ring size:
.cursor-ring {
    width: 60px;  // From 40px
    height: 60px; // From 40px
}

// In JS, increase activation scale:
scale: 2,  // From 1.5
```

### Slower, More Cinematic Feel
```javascript
// Increase all durations by 30%:
duration: 1.3,  // From 1
// Decrease scrub for smoother scroll sync:
scrub: 1.5,  // From 1
```

### Color Scheme: Dark Blue to Cyan
```css
--primary: #0a1929;
--secondary: #ffffff;
--accent: #00bcd4;
--gray-dark: #1a2940;
```

## Advanced: Custom Easing

Create custom cubic bezier easing:

```javascript
// Reference: (x1, y1, x2, y2) from 0-1
gsap.to(element, {
    y: 0,
    ease: 'cubic-bezier(0.85, 0, 0.15, 1)'
});
```

Use [cubic-bezier.com](https://cubic-bezier.com) to visualize.

## Support & Troubleshooting

**Animation not triggering?**
- Set `markers: true` in ScrollTrigger to debug
- Check if element exists in DOM
- Ensure scroll position matches trigger points

**Cursor not following?**
- Check browser console for errors
- Verify CSS `cursor: none` is applied to body
- Test in different browsers

**Performance issues on scroll?**
- Reduce number of animated elements
- Increase scrub value for less updating
- Remove parallax effects on mobile

**Mobile animations feel janky?**
- Reduce stagger delay on mobile devices
- Use media queries to disable parallax
- Increase animation durations slightly

## Next Steps

1. **Explore GSAP docs** - https://gsap.com/docs
2. **Try ScrollTrigger animations** - Experiment with start/end values
3. **Customize colors** - Create your brand identity
4. **Add content** - Replace placeholder text and images
5. **Add sound** - Consider subtle audio cues on interactions

## License & Attribution

This is a recreation of cinematic web design principles inspired by minhpham.design.

Built with:
- **GSAP 3.12** - Animation library
- **ScrollTrigger** - Scroll-based animations
- **Vanilla JavaScript** - No framework dependencies
