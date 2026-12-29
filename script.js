/*==================================================================
   script.js – Globale UI-Interaktivität
   1. Mobile Menu Toggle
   2. Active Nav Link Highlighting
===================================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // -----------------------------------------------------------------
    // 1. MOBILE MENU
    // -----------------------------------------------------------------
    const navToggle = document.querySelector(".nav-toggle");
    const mobileMenu = document.querySelector(".nav-links.mobile");

    if (navToggle && mobileMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("open");
            navToggle.classList.toggle("open", isOpen);
            const iconImg = navToggle.querySelector(".nav-icon");
            if (iconImg) {
                const menuSrc = iconImg.getAttribute("data-menu-src");
                const closeSrc = iconImg.getAttribute("data-close-src");
                iconImg.setAttribute("src", isOpen ? closeSrc : menuSrc);
            }
            navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        // Close mobile menu when a link is clicked
        mobileMenu.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("open");
                navToggle.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                // Reset icon on close
                const iconImg = navToggle.querySelector(".nav-icon");
                 if (iconImg) {
                    const menuSrc = iconImg.getAttribute("data-menu-src");
                    iconImg.setAttribute("src", menuSrc);
                 }
            });
        });
    }

    // -----------------------------------------------------------------
    // 2. ACTIVE NAV LINK
    // -----------------------------------------------------------------
    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-link").forEach(link => {
        // Create a full URL object to safely resolve the path
        const linkPath = new URL(link.href, window.location.origin).pathname;
        if (linkPath === currentPath) {
            link.classList.add("active");
        }
    });

    // -----------------------------------------------------------------
    // 3. PLAY MODE TOGGLE
    // -----------------------------------------------------------------
    const playModeToggle = document.getElementById('play-mode-toggle-switch');
    if (playModeToggle && typeof game !== 'undefined') {
        // Set initial state of the toggle
        playModeToggle.checked = game.state.playMode;

        // Add listener
        playModeToggle.addEventListener('change', (e) => {
            game.setPlayMode(e.target.checked);
        });
    }

    // -----------------------------------------------------------------
    // 4. HOME REVEAL ANIMATION
    // -----------------------------------------------------------------
    const revealLines = document.querySelectorAll('.reveal-line');
    if (revealLines.length > 0) {
        const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

        revealLines.forEach(line => {
            line.style.setProperty('--line-offset', line.dataset.revealLine || '0');
        });

        const updateRevealProgress = () => {
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            const doc = document.documentElement;
            const reachedPageBottom = window.scrollY + viewportHeight >= doc.scrollHeight - 2;

            revealLines.forEach(line => {
                if (reachedPageBottom) {
                    line.style.setProperty('--line-progress', '1');
                    return;
                }

                const rect = line.getBoundingClientRect();
                const lineOffset = Number(line.dataset.revealLine || 0);
                const start = viewportHeight * (0.99 - (lineOffset * 0.015));
                const end = viewportHeight * (0.56 - (lineOffset * 0.02));
                const rawProgress = (start - rect.top) / (start - end);
                const progress = clamp(rawProgress, 0, 1);

                line.style.setProperty('--line-progress', progress.toFixed(3));
            });
        };

        let ticking = false;
        const requestRevealUpdate = () => {
            if (ticking) {
                return;
            }

            ticking = true;
            window.requestAnimationFrame(() => {
                updateRevealProgress();
                ticking = false;
            });
        };

        updateRevealProgress();
        window.addEventListener('scroll', requestRevealUpdate, { passive: true });
        window.addEventListener('resize', requestRevealUpdate);
        window.addEventListener('load', requestRevealUpdate);
    }

});
