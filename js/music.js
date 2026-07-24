/* =============================================
   MUSIC.JS - Background Music Controls
   ============================================= */

'use strict';

/**
 * Music Module
 * Handles background music playback and controls
 */

const Music = {
    audio: null,
    isPlaying: false,
    isMuted: false,
    volume: 0.3,

    /**
     * Initialize music controls
     */
    init() {
        this.audio = document.getElementById('bg-music');
        if (!this.audio) return;

        this.audio.volume = this.volume;
        this.bindEvents();
    },

    /**
     * Bind music control events
     */
    bindEvents() {
        const toggleBtn = document.getElementById('music-toggle');
        const volumeRange = document.getElementById('volume-range');
        const volumeIcon = document.getElementById('volume-icon');

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggle());
        }

        if (volumeRange) {
            volumeRange.addEventListener('input', (e) => {
                this.setVolume(e.target.value / 100);
            });
        }
    },

    /**
     * Play music
     */
    play() {
        if (!this.audio) return;

        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
        }).catch(() => {
            // Browser blocked autoplay - will play on next interaction
            console.log('Music autoplay blocked. Will play on user interaction.');
        });
    },

    /**
     * Pause music
     */
    pause() {
        if (!this.audio) return;
        this.audio.pause();
        this.isPlaying = false;
        this.updateUI();
    },

    /**
     * Toggle play/pause
     */
    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    },

    /**
     * Set volume
     * @param {number} vol - volume from 0 to 1
     */
    setVolume(vol) {
        this.volume = vol;
        if (this.audio) {
            this.audio.volume = vol;
        }

        // Update volume icon
        const volumeIcon = document.getElementById('volume-icon');
        if (volumeIcon) {
            if (vol === 0) {
                volumeIcon.className = 'fas fa-volume-mute';
            } else if (vol < 0.5) {
                volumeIcon.className = 'fas fa-volume-down';
            } else {
                volumeIcon.className = 'fas fa-volume-up';
            }
        }
    },

    /**
     * Toggle mute
     */
    mute() {
        if (this.isMuted) {
            this.setVolume(0.3);
            this.isMuted = false;
        } else {
            this.setVolume(0);
            this.isMuted = true;
        }
    },

    /**
     * Update play/pause button UI
     */
    updateUI() {
        const icon = document.getElementById('music-icon');
        if (icon) {
            icon.className = this.isPlaying ? 'fas fa-pause' : 'fas fa-play';
        }
    },

    /**
     * Show music controls
     */
    showControls() {
        const controls = document.getElementById('music-controls');
        if (controls) {
            controls.classList.remove('hidden');
            gsap.fromTo(controls, { opacity: 0, y: 20 }, {
                opacity: 1, y: 0, duration: 0.6, ease: 'power2.out'
            });
        }
    }
};

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
    Music.init();
});
