// Morning Glory - Scroll Animation System
(function() {
    'use strict';

    // Scroll animation observer
    var animObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    // Observe all animated elements
    var selectors = [
        '.anim-fade-up', '.anim-fade-down', '.anim-fade-left', '.anim-fade-right',
        '.anim-scale-in', '.anim-zoom-in', '.anim-blur-in', '.anim-rotate-in',
        '.img-reveal', 'footer .grid'
    ];
    document.querySelectorAll(selectors.join(', ')).forEach(function(el) {
        animObserver.observe(el);
    });
})();
