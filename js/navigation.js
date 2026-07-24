/* =============================================
   NAVIGATION.JS - Screen Navigation
   ============================================= */

'use strict';

/**
 * Navigation Module
 * Handles screen transitions
 */

const Navigation = {
    screens: [
        'intro-screen',
        'loading-screen',
        'screen-envelope',
        'screen-welcome',
        'screen-story',
        'screen-details',
        'screen-countdown',
        'screen-bless',
        'screen-final'
    ],

    currentScreenIndex: 0,

    /**
     * Navigate to a specific screen
     * @param {string} targetId - target screen id
     */
    goToScreen(targetId) {
        const currentScreen = document.querySelector('.screen.active');
        const targetScreen = document.getElementById(targetId);

        if (!targetScreen || currentScreen === targetScreen) return;

        // Deactivate current
        if (currentScreen) {
            currentScreen.classList.remove('active');
            currentScreen.style.opacity = '0';
            setTimeout(() => {
                currentScreen.style.visibility = 'hidden';
            }, 800);
        }

        // Activate target
        targetScreen.style.visibility = 'visible';
        targetScreen.style.opacity = '0';
        targetScreen.classList.add('active');

        // Fade in
        setTimeout(() => {
            targetScreen.style.opacity = '1';
        }, 50);

        WeddingApp.currentScreen = targetId;
        this.currentScreenIndex = this.screens.indexOf(targetId);

        // Screen-specific post-navigation actions
        this.onScreenEnter(targetId);
    },

    /**
     * Actions to run after entering a screen
     * @param {string} screenId
     */
    onScreenEnter(screenId) {
        switch (screenId) {
            case 'screen-welcome':
                Music.showControls();
                break;

            case 'screen-story':
                setTimeout(() => Animations.animateTimeline(), 300);
                break;

            case 'screen-countdown':
                Countdown.start();
                break;

            case 'screen-final':
                ConfettiEffects.celebrate();
                setTimeout(() => Animations.finalScreenEntrance(), 500);
                break;
        }

        // Refresh AOS
        AOS.refresh();
    }
};

/* =============================================
   GLOBAL navigateTo() FOR ONCLICK HANDLERS
   ============================================= */
function navigateTo(screenId) {
    Navigation.goToScreen(screenId);
}

/* =============================================
   ENVELOPE CLICK HANDLER
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-invitation-btn');
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            if (!WeddingApp.isOpened) {
                WeddingApp.isOpened = true;
                Music.play();
                Animations.openEnvelope(() => {
                    WeddingApp.musicStarted = true;
                });
            }
        });
    }

    const waxSeal = document.getElementById('wax-seal');
    if (waxSeal) {
        waxSeal.addEventListener('click', () => {
            if (!WeddingApp.isOpened) {
                openBtn.click();
            }
        });
    }
});
