// Custom Cursor Animation
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.classList.add('visible');
});

document.addEventListener('mouseenter', () => {
    cursor.classList.add('visible');
});

document.addEventListener('mouseleave', () => {
    cursor.classList.remove('visible');
});

// Make cursor active on interactive elements
document.addEventListener('mouseover', (e) => {
    if (e.target.tagName === 'A' || 
        e.target.tagName === 'BUTTON' || 
        e.target.classList.contains('project-card') ||
        e.target.classList.contains('about-card') ||
        e.target.classList.contains('skill-category') ||
        e.target.classList.contains('filter-btn') ||
        e.target.classList.contains('project-item') ||
        e.target.classList.contains('hero-title') ||
        e.target.classList.contains('word') ||
        e.target.closest('.project-item') ||
        e.target.closest('.hero-title') ||
        e.target.classList.contains('admin-menu-item')) {
        cursor.classList.add('active');
    } else {
        cursor.classList.remove('active');
    }
});

document.addEventListener('mouseout', () => {
    cursor.classList.remove('active');
});

// Hide cursor on touch devices
if (window.matchMedia('(hover: none)').matches) {
    document.querySelector('.custom-cursor').style.display = 'none';
}
