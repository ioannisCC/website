// utils/animations.js

import { TIMINGS } from './constants';
import { easeSmooth, easeInOut, easeOut } from './easing';

/**
 * GSAP animation presets and configurations
 * Used throughout the site for consistent animations
 */

// ============================================
// GSAP DEFAULTS
// ============================================

export const GSAP_DEFAULTS = {
  ease: 'power2.inOut',
  duration: 0.8,
};

// ============================================
// TEXT ANIMATIONS
// ============================================

/**
 * Letter-by-letter reveal animation config
 */
export const letterRevealConfig = {
  duration: TIMINGS.letterReveal / 1000, // Convert to seconds
  stagger: TIMINGS.letterStagger / 1000,
  ease: 'power2.out',
  from: {
    opacity: 0,
    y: 20,
  },
  to: {
    opacity: 1,
    y: 0,
  },
};

/**
 * Text fade in from bottom
 */
export const textFadeInConfig = {
  duration: 0.8,
  ease: 'power2.out',
  from: {
    opacity: 0,
    y: 30,
  },
  to: {
    opacity: 1,
    y: 0,
  },
};

/**
 * Text fade out to top
 */
export const textFadeOutConfig = {
  duration: 0.6,
  ease: 'power2.in',
  to: {
    opacity: 0,
    y: -30,
  },
};

// ============================================
// BOOK ANIMATIONS
// ============================================

/**
 * Book page open animation
 */
export const bookOpenConfig = {
  duration: TIMINGS.pageOpen / 1000,
  ease: 'power2.inOut',
  from: {
    rotateY: -90,
    opacity: 0,
  },
  to: {
    rotateY: 0,
    opacity: 1,
  },
};

/**
 * Book page close animation
 */
export const bookCloseConfig = {
  duration: TIMINGS.pageClose / 1000,
  ease: 'power2.inOut',
  to: {
    rotateY: 90,
    opacity: 0,
  },
};

/**
 * Hardcover reveal animation
 */
export const hardcoverRevealConfig = {
  duration: TIMINGS.hardcoverReveal / 1000,
  ease: 'power2.out',
  from: {
    scale: 0.9,
    opacity: 0,
  },
  to: {
    scale: 1,
    opacity: 1,
  },
};

// ============================================
// PARTICLE ANIMATIONS
// ============================================

/**
 * Particle explosion config
 */
export const particleExplodeConfig = {
  duration: TIMINGS.explosion / 1000,
  ease: 'power2.out',
  stagger: {
    amount: 0.5,
    from: 'center',
  },
};

/**
 * Particle coalesce config
 */
export const particleCoalesceConfig = {
  duration: TIMINGS.sphereCoalesce / 1000,
  ease: 'power3.inOut',
  stagger: {
    amount: 0.8,
    from: 'random',
  },
};

// ============================================
// 3D ELEMENT ANIMATIONS
// ============================================

/**
 * Card float in animation
 */
export const cardFloatInConfig = {
  duration: 1.2,
  ease: 'power2.out',
  from: {
    z: -50,
    opacity: 0,
    scale: 0.8,
  },
  to: {
    z: 0,
    opacity: 1,
    scale: 1,
  },
};

/**
 * Sphere reveal animation
 */
export const sphereRevealConfig = {
  duration: 1.5,
  ease: 'power3.out',
  from: {
    opacity: 0,
    scale: 0.5,
  },
  to: {
    opacity: 1,
    scale: 1,
  },
};

// ============================================
// SCROLL ANIMATIONS
// ============================================

/**
 * Parallax scroll config
 */
export const parallaxScrollConfig = (speed = 1) => ({
  scrub: 0.5,
  ease: 'none',
  yPercent: -50 * speed,
});

/**
 * Fade on scroll config
 */
export const fadeOnScrollConfig = {
  scrub: 0.3,
  ease: 'none',
  from: {
    opacity: 0,
  },
  to: {
    opacity: 1,
  },
};

/**
 * Scale on scroll config
 */
export const scaleOnScrollConfig = {
  scrub: 0.5,
  ease: 'none',
  from: {
    scale: 0.8,
  },
  to: {
    scale: 1,
  },
};

// ============================================
// TRANSITION ANIMATIONS
// ============================================

/**
 * Slide in from right
 */
export const slideInRightConfig = {
  duration: 0.8,
  ease: 'power2.out',
  from: {
    x: 100,
    opacity: 0,
  },
  to: {
    x: 0,
    opacity: 1,
  },
};

/**
 * Slide out to left
 */
export const slideOutLeftConfig = {
  duration: 0.8,
  ease: 'power2.in',
  to: {
    x: -100,
    opacity: 0,
  },
};

/**
 * Fade and scale in
 */
export const fadeScaleInConfig = {
  duration: 0.6,
  ease: 'back.out(1.2)',
  from: {
    scale: 0.9,
    opacity: 0,
  },
  to: {
    scale: 1,
    opacity: 1,
  },
};

// ============================================
// MOUSE FOLLOW ANIMATIONS
// ============================================

/**
 * Smooth mouse follow config
 */
export const mouseFollowConfig = {
  duration: 0.8,
  ease: 'power2.out',
};

/**
 * Quick mouse follow config
 */
export const mouseFollowQuickConfig = {
  duration: 0.3,
  ease: 'power2.out',
};

// ============================================
// BREATHING ANIMATIONS
// ============================================

/**
 * Subtle breathing scale config
 */
export const breathingConfig = {
  duration: TIMINGS.breathingCycle / 1000,
  ease: 'sine.inOut',
  repeat: -1, // Infinite
  yoyo: true,
  from: {
    scale: 0.98,
  },
  to: {
    scale: 1.02,
  },
};

/**
 * Gentle float config
 */
export const gentleFloatConfig = {
  duration: 4,
  ease: 'sine.inOut',
  repeat: -1,
  yoyo: true,
  from: {
    y: -5,
  },
  to: {
    y: 5,
  },
};

// ============================================
// ROTATION ANIMATIONS
// ============================================

/**
 * Continuous rotation config
 */
export const continuousRotateConfig = (duration = 20) => ({
  duration,
  ease: 'none',
  repeat: -1,
  rotation: 360,
});

/**
 * Slow rotation config
 */
export const slowRotateConfig = {
  duration: TIMINGS.sphereRotation / 1000,
  ease: 'none',
  repeat: -1,
  rotation: 360,
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Create a stagger config
 */
export const createStagger = (amount = 0.1, from = 'start') => ({
  amount,
  from,
});

/**
 * Create a delay
 */
export const createDelay = (seconds) => ({
  delay: seconds,
});

/**
 * Combine configs
 */
export const combineConfigs = (...configs) => {
  return Object.assign({}, ...configs);
};

// ============================================
// TIMELINE HELPERS
// ============================================

/**
 * Create a basic timeline config
 */
export const createTimelineConfig = (paused = false) => ({
  paused,
  defaults: {
    ease: 'power2.inOut',
    duration: 0.8,
  },
});

/**
 * Create a scroll timeline config
 */
export const createScrollTimelineConfig = (trigger, start = 'top top', end = 'bottom top') => ({
  scrollTrigger: {
    trigger,
    start,
    end,
    scrub: 0.5,
  },
});

// ============================================
// PRESET COMBINATIONS
// ============================================

/**
 * Complete fade in animation
 */
export const fadeIn = combineConfigs(
  textFadeInConfig,
  { duration: 0.6 }
);

/**
 * Complete fade out animation
 */
export const fadeOut = combineConfigs(
  textFadeOutConfig,
  { duration: 0.4 }
);

/**
 * Quick pop animation
 */
export const quickPop = {
  duration: 0.3,
  ease: 'back.out(2)',
  from: {
    scale: 0,
    opacity: 0,
  },
  to: {
    scale: 1,
    opacity: 1,
  },
};

/**
 * Smooth slide animation
 */
export const smoothSlide = {
  duration: 1,
  ease: 'power3.inOut',
};

// ============================================
// EXPORT ALL
// ============================================

export default {
  // Defaults
  GSAP_DEFAULTS,
  
  // Text
  letterRevealConfig,
  textFadeInConfig,
  textFadeOutConfig,
  
  // Book
  bookOpenConfig,
  bookCloseConfig,
  hardcoverRevealConfig,
  
  // Particles
  particleExplodeConfig,
  particleCoalesceConfig,
  
  // 3D
  cardFloatInConfig,
  sphereRevealConfig,
  
  // Scroll
  parallaxScrollConfig,
  fadeOnScrollConfig,
  scaleOnScrollConfig,
  
  // Transitions
  slideInRightConfig,
  slideOutLeftConfig,
  fadeScaleInConfig,
  
  // Mouse
  mouseFollowConfig,
  mouseFollowQuickConfig,
  
  // Breathing
  breathingConfig,
  gentleFloatConfig,
  
  // Rotation
  continuousRotateConfig,
  slowRotateConfig,
  
  // Helpers
  createStagger,
  createDelay,
  combineConfigs,
  createTimelineConfig,
  createScrollTimelineConfig,
  
  // Presets
  fadeIn,
  fadeOut,
  quickPop,
  smoothSlide,
};