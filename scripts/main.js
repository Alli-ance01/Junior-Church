/**
 * RCCG Junior Church - Main JavaScript
 * 
 * ARCHITECTURE: Orchestration layer for all modules
 * PHILOSOPHY: Progressive enhancement, graceful degradation
 * 
 * This file initializes core functionality and coordinates between modules.
 * Individual features are in /modules/ for better organization.
 */

(function () {
    'use strict';

    // ===============================================
    // INITIALIZATION
    // ===============================================

    console.log('🚀 RCCG Junior Church website initializing...');

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        initSmoothScroll();
        initLazyLoading();
        logEnvironmentInfo();
    }

    // ===============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // WHY: Better UX for in-page navigation
    // ===============================================

    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');

                // Skip if it's just "#"
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    e.preventDefault();

                    // Smooth scroll to target
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });

                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, targetId);
                    }

                    // Focus target for accessibility (skip links)
                    if (targetElement.hasAttribute('tabindex')) {
                        targetElement.focus();
                    }
                }
            });
        });
    }

    // ===============================================
    // LAZY LOADING FOR IMAGES
    // WHY: Performance - only load images when needed
    // NOTE: Uses native lazy loading (loading="lazy")
    // ===============================================

    function initLazyLoading() {
        // Modern browsers support native lazy loading
        // This is a fallback for older browsers

        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            console.log('✅ Native lazy loading supported');
            return;
        }

        // Fallback: Intersection Observer for older browsers
        const images = document.querySelectorAll('img[loading="lazy"]');

        if (images.length === 0) return;

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            imageObserver.observe(img);
        });

        console.log(`✅ Lazy loading initialized for ${images.length} images`);
    }

    // ===============================================
    // UTILITY FUNCTIONS
    // ===============================================

    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ===============================================
    // ENVIRONMENT INFO (Development Only)
    // ===============================================

    function logEnvironmentInfo() {
        const isDev = window.location.hostname === 'localhost' ||
            window.location.hostname === '127.0.0.1';

        if (!isDev) return;

        console.log('%c📊 Environment Info', 'font-weight: bold; font-size: 14px;');
        console.log('Screen:', window.screen.width + 'x' + window.screen.height);
        console.log('Viewport:', window.innerWidth + 'x' + window.innerHeight);
        console.log('Connection:', navigator.connection ? navigator.connection.effectiveType : 'unknown');
        console.log('User Agent:', navigator.userAgent);
    }

    // ===============================================
    // EXPOSE UTILITIES GLOBALLY
    // ===============================================

    window.utils = {
        debounce,
        throttle,
    };

    console.log('✅ Main script initialized');

})();
