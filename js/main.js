/* =============================================
   MAIN.JS - Application Initialization
   ============================================= */

'use strict';

/**
 * Wedding Invitation Application
 * Main entry point - initializes all modules
 */

const WeddingApp = {
    currentScreen: 'intro-screen',
    isOpened: false,
    musicStarted: false,

    /**
     * Initialize the application
     */
    init() {
        this.initAOS();
        this.startIntro();
    },

    /**
     * Initialize AOS (Animate On Scroll)
     */
    initAOS() {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    },

    /**
     * Start the intro animation sequence
     */
    startIntro() {
        setTimeout(() => {
            Animations.introSequence(() => {
                Navigation.goToScreen('loading-screen');
                this.startLoading();
            });
        }, 500);
    },

    /**
     * Start the loading screen
     */
    startLoading() {
        const loadingBar = document.querySelector('.loading-bar');
        let progress = 0;

        const loadInterval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadInterval);
                setTimeout(() => {
                    Navigation.goToScreen('screen-envelope');
                    Animations.envelopeEntrance();
                    this.createFloatingPetals();
                }, 600);
            }
            loadingBar.style.width = progress + '%';
        }, 200);
    },

    /**
     * Create floating petal elements with warm festive colors
     */
    createFloatingPetals() {
        const container = document.getElementById('floating-petals-overlay');
        const petalColors = ['#E8B4B8', '#FDEEF2', '#D4AF37', '#F5E6A3', '#FFE8D6', '#F8F1E7'];

        for (let i = 0; i < 25; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.backgroundColor = petalColors[Math.floor(Math.random() * petalColors.length)];
            petal.style.animationDuration = (Math.random() * 10 + 10) + 's';
            petal.style.animationDelay = (Math.random() * 15) + 's';
            petal.style.width = (Math.random() * 10 + 8) + 'px';
            petal.style.height = (Math.random() * 10 + 8) + 'px';
            container.appendChild(petal);
        }
    },

    /**
     * Add ripple effect to buttons
     */
    addRippleEffects() {
        document.querySelectorAll('.btn-gold').forEach(btn => {
            btn.addEventListener('click', function (e) {
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
};

/* =============================================
   INITIALIZATION
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
    WeddingApp.init();
    WeddingApp.addRippleEffects();
});
