/* =============================================
   ANIMATIONS.JS - GSAP Animations
   ============================================= */

'use strict';

/**
 * Animations Module
 * Handles all GSAP-powered animations
 */

const Animations = {

    /**
     * Intro animation sequence (J - Heart - K - tagline)
     * @param {Function} onComplete - callback after sequence
     */
    introSequence(onComplete) {
        const tl = gsap.timeline({ onComplete });

        // Letter J
        tl.to('.intro-j', {
            opacity: 1,
            duration: 1.2,
            ease: 'power2.out'
        })
        // Heart
        .to('.intro-heart-icon', {
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, '+=0.3')
        // Letter K
        .to('.intro-k', {
            opacity: 1,
            duration: 1.2,
            ease: 'power2.out'
        }, '+=0.2')
        // Tagline
        .to('.intro-tagline', {
            opacity: 1,
            duration: 1,
            ease: 'power2.out'
        }, '+=0.5')
        // Hold
        .to({}, { duration: 1.5 })
        // Fade out
        .to('.intro-content', {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.in'
        });
    },

    /**
     * Envelope entrance animation
     */
    envelopeEntrance() {
        const envelope = document.querySelector('.envelope');
        const openBtn = document.getElementById('open-invitation-btn');

        gsap.fromTo(envelope, {
            y: 60,
            opacity: 0,
            scale: 0.9
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out'
        });

        gsap.fromTo(openBtn, {
            y: 30,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.8,
            ease: 'power2.out'
        });

        // Floating animation for envelope
        gsap.to(envelope, {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 1.5
        });
    },

    /**
     * Envelope open animation
     * @param {Function} onComplete - callback after animation
     */
    openEnvelope(onComplete) {
        const seal = document.getElementById('wax-seal');
        const flap = document.getElementById('envelope-flap');
        const letter = document.getElementById('envelope-letter');
        const openBtn = document.getElementById('open-invitation-btn');

        // Hide button
        gsap.to(openBtn, { opacity: 0, duration: 0.3, onComplete: () => openBtn.style.display = 'none' });

        // Break seal
        seal.classList.add('broken');

        // Open flap
        setTimeout(() => {
            flap.classList.add('open');
        }, 400);

        // Slide letter up
        setTimeout(() => {
            letter.classList.add('slide-up');
        }, 800);

        // Fade envelope and transition
        setTimeout(() => {
            gsap.to('#screen-envelope', {
                opacity: 0,
                duration: 0.8,
                onComplete: () => {
                    Navigation.goToScreen('screen-welcome');
                    Animations.welcomeEntrance();
                }
            });
        }, 2000);
    },

    /**
     * Welcome screen entrance
     */
    welcomeEntrance() {
        const content = document.querySelector('.welcome-content');
        gsap.fromTo(content, {
            opacity: 0,
            y: 40
        }, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out'
        });

        // Animate names
        gsap.fromTo('.name-j', { opacity: 0, x: -30 }, {
            opacity: 1, x: 0, duration: 1, delay: 0.5, ease: 'power2.out'
        });
        gsap.fromTo('.name-k', { opacity: 0, x: 30 }, {
            opacity: 1, x: 0, duration: 1, delay: 0.7, ease: 'power2.out'
        });
    },

    /**
     * Story timeline animation
     */
    animateTimeline() {
        const items = document.querySelectorAll('.timeline-item');
        items.forEach((item, i) => {
            gsap.fromTo(item, {
                opacity: 0,
                x: i % 2 === 0 ? -40 : 40
            }, {
                opacity: 1,
                x: 0,
                duration: 0.8,
                delay: i * 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });
    },

    /**
     * Countdown flip animation
     * @param {string} id - element id
     */
    animateCountdownFlip(id) {
        const el = document.getElementById(id);
        gsap.fromTo(el, {
            rotateX: 0
        }, {
            rotateX: -90,
            duration: 0.15,
            ease: 'power2.in',
            onComplete: () => {
                gsap.to(el, {
                    rotateX: 0,
                    duration: 0.15,
                    ease: 'power2.out'
                });
            }
        });
    },

    /**
     * Final screen magical entrance
     */
    finalScreenEntrance() {
        gsap.fromTo('.final-title', {
            scale: 0.5,
            opacity: 0
        }, {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'back.out(1.7)'
        });

        // Create extra sparkles
        this.createFinalSparkles();
    },

    /**
     * Create sparkle stars for final screen
     */
    createFinalSparkles() {
        const container = document.getElementById('screen-final');
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle-star';
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.top = Math.random() * 100 + '%';
                sparkle.style.animationDuration = (Math.random() * 2 + 1) + 's';
                container.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 3000);
            }, i * 100);
        }
    }
};
