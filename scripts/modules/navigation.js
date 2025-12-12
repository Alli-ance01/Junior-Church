/**
 * RCCG Junior Church - Navigation Module
 * 
 * ARCHITECTURE: Mobile menu control with accessibility
 * PROGRESSIVE ENHANCEMENT: Works without JS (anchor links), better with JS
 * ACCESSIBILITY: ARIA attributes, keyboard traps, focus management
 */

(function () {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        const toggle = document.getElementById('nav-toggle');
        const menu = document.getElementById('main-menu');
        const backdrop = document.getElementById('nav-backdrop');
        const nav = document.querySelector('.nav');

        if (!toggle || !menu || !backdrop) {
            console.warn('Navigation elements not found');
            return;
        }

        // ===============================================
        // MOBILE MENU TOGGLE
        // ===============================================

        toggle.addEventListener('click', function () {
            const isOpen = toggle.classList.contains('nav__toggle--active');

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        function openMenu() {
            toggle.classList.add('nav__toggle--active');
            menu.classList.add('nav__menu--active');
            backdrop.classList.add('nav__backdrop--active');

            // Update ARIA
            toggle.setAttribute('aria-expanded', 'true');
            backdrop.setAttribute('aria-hidden', 'false');

            // Prevent body scroll on mobile
            document.body.style.overflow = 'hidden';

            // Trap focus in menu
            trapFocus(menu);
        }

        function closeMenu() {
            toggle.classList.remove('nav__toggle--active');
            menu.classList.remove('nav__menu--active');
            backdrop.classList.remove('nav__backdrop--active');

            // Update ARIA
            toggle.setAttribute('aria-expanded', 'false');
            backdrop.setAttribute('aria-hidden', 'true');

            // Restore body scroll
            document.body.style.overflow = '';

            // Return focus to toggle button
            toggle.focus();
        }

        // ===============================================
        // BACKDROP CLICK TO CLOSE
        // ===============================================

        backdrop.addEventListener('click', closeMenu);

        // ===============================================
        // ESC KEY TO CLOSE
        // ===============================================

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('nav__menu--active')) {
                closeMenu();
            }
        });

        // ===============================================
        // CLOSE MENU ON LINK CLICK (smooth UX)
        // ===============================================

        const menuLinks = menu.querySelectorAll('.nav__item');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Small delay so the click registers
                setTimeout(closeMenu, 100);
            });
        });

        // ===============================================
        // STICKY NAV SHADOW ON SCROLL
        // ===============================================

        let lastScroll = 0;
        window.addEventListener('scroll', function () {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                nav.classList.add('nav--scrolled');
            } else {
                nav.classList.remove('nav--scrolled');
            }

            lastScroll = currentScroll;
        });

        // ===============================================
        // FOCUS TRAP HELPER
        // WHY: Keyboard users should stay within menu when open
        // ===============================================

        function trapFocus(element) {
            const focusableElements = element.querySelectorAll(
                'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
            );

            if (focusableElements.length === 0) return;

            const firstFocusable = focusableElements[0];
            const lastFocusable = focusableElements[focusableElements.length - 1];

            // Focus first element
            firstFocusable.focus();

            // Listen for tab navigation
            element.addEventListener('keydown', function (e) {
                if (e.key !== 'Tab') return;

                // If shift+tab on first element, go to last
                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
                // If tab on last element, go to first
                else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            });
        }

        console.log('✅ Navigation module initialized');
    }

})();
