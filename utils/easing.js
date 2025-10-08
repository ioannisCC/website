// utils/easing.js

/**
 * Easing functions for animations
 * All functions take a value from 0 to 1 and return an eased value from 0 to 1
 */

// ============================================
// CUBIC BEZIER EASINGS (CSS-style)
// ============================================

/**
 * Smooth easing (industry standard)
 * cubic-bezier(0.4, 0.0, 0.2, 1)
 */
export const easeSmooth = (t) => {
  return cubicBezier(t, 0.4, 0.0, 0.2, 1);
};

/**
 * Ease in out
 * cubic-bezier(0.42, 0, 0.58, 1)
 */
export const easeInOut = (t) => {
  return cubicBezier(t, 0.42, 0, 0.58, 1);
};

/**
 * Ease out (fast start, slow end)
 * cubic-bezier(0, 0, 0.2, 1)
 */
export const easeOut = (t) => {
  return cubicBezier(t, 0, 0, 0.2, 1);
};

/**
 * Ease in (slow start, fast end)
 * cubic-bezier(0.4, 0, 1, 1)
 */
export const easeIn = (t) => {
  return cubicBezier(t, 0.4, 0, 1, 1);
};

// ============================================
// STANDARD EASINGS
// ============================================

export const linear = (t) => t;

export const easeInQuad = (t) => t * t;

export const easeOutQuad = (t) => t * (2 - t);

export const easeInOutQuad = (t) => {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
};

export const easeInCubic = (t) => t * t * t;

export const easeOutCubic = (t) => {
  const t1 = t - 1;
  return t1 * t1 * t1 + 1;
};

export const easeInOutCubic = (t) => {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
};

export const easeInQuart = (t) => t * t * t * t;

export const easeOutQuart = (t) => {
  const t1 = t - 1;
  return 1 - t1 * t1 * t1 * t1;
};

export const easeInOutQuart = (t) => {
  const t1 = t - 1;
  return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * t1 * t1 * t1 * t1;
};

export const easeInQuint = (t) => t * t * t * t * t;

export const easeOutQuint = (t) => {
  const t1 = t - 1;
  return 1 + t1 * t1 * t1 * t1 * t1;
};

export const easeInOutQuint = (t) => {
  const t1 = t - 1;
  return t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * t1 * t1 * t1 * t1 * t1;
};

// ============================================
// SINE EASINGS
// ============================================

export const easeInSine = (t) => {
  return 1 - Math.cos((t * Math.PI) / 2);
};

export const easeOutSine = (t) => {
  return Math.sin((t * Math.PI) / 2);
};

export const easeInOutSine = (t) => {
  return -(Math.cos(Math.PI * t) - 1) / 2;
};

// ============================================
// EXPO EASINGS
// ============================================

export const easeInExpo = (t) => {
  return t === 0 ? 0 : Math.pow(2, 10 * t - 10);
};

export const easeOutExpo = (t) => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

export const easeInOutExpo = (t) => {
  if (t === 0) return 0;
  if (t === 1) return 1;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
};

// ============================================
// CIRCULAR EASINGS
// ============================================

export const easeInCirc = (t) => {
  return 1 - Math.sqrt(1 - Math.pow(t, 2));
};

export const easeOutCirc = (t) => {
  return Math.sqrt(1 - Math.pow(t - 1, 2));
};

export const easeInOutCirc = (t) => {
  return t < 0.5
    ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2
    : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2;
};

// ============================================
// BACK EASINGS (overshoot)
// ============================================

export const easeInBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return c3 * t * t * t - c1 * t * t;
};

export const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const easeInOutBack = (t) => {
  const c1 = 1.70158;
  const c2 = c1 * 1.525;
  return t < 0.5
    ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
    : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2;
};

// ============================================
// ELASTIC EASINGS (bounce)
// ============================================

export const easeInElastic = (t) => {
  const c4 = (2 * Math.PI) / 3;
  return t === 0
    ? 0
    : t === 1
    ? 1
    : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4);
};

export const easeOutElastic = (t) => {
  const c4 = (2 * Math.PI) / 3;
  return t === 0
    ? 0
    : t === 1
    ? 1
    : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
};

export const easeInOutElastic = (t) => {
  const c5 = (2 * Math.PI) / 4.5;
  return t === 0
    ? 0
    : t === 1
    ? 1
    : t < 0.5
    ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c5)) / 2
    : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c5)) / 2 + 1;
};

// ============================================
// BOUNCE EASINGS
// ============================================

export const easeOutBounce = (t) => {
  const n1 = 7.5625;
  const d1 = 2.75;

  if (t < 1 / d1) {
    return n1 * t * t;
  } else if (t < 2 / d1) {
    return n1 * (t -= 1.5 / d1) * t + 0.75;
  } else if (t < 2.5 / d1) {
    return n1 * (t -= 2.25 / d1) * t + 0.9375;
  } else {
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  }
};

export const easeInBounce = (t) => {
  return 1 - easeOutBounce(1 - t);
};

export const easeInOutBounce = (t) => {
  return t < 0.5
    ? (1 - easeOutBounce(1 - 2 * t)) / 2
    : (1 + easeOutBounce(2 * t - 1)) / 2;
};

// ============================================
// CUBIC BEZIER IMPLEMENTATION
// ============================================

/**
 * Generic cubic bezier function
 * Used by CSS-style easings
 */
function cubicBezier(t, p1x, p1y, p2x, p2y) {
  // Using Newton-Raphson iteration for precision
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;
  
  // Solve for t given x
  function solveCurveX(x) {
    let t2 = x;
    for (let i = 0; i < 8; i++) {
      const x2 = ((ax * t2 + bx) * t2 + cx) * t2 - x;
      if (Math.abs(x2) < 1e-6) return t2;
      const d2 = (3 * ax * t2 + 2 * bx) * t2 + cx;
      if (Math.abs(d2) < 1e-6) break;
      t2 = t2 - x2 / d2;
    }
    return t2;
  }
  
  const t2 = solveCurveX(t);
  return ((ay * t2 + by) * t2 + cy) * t2;
}

// ============================================
// PRESETS FOR EASY USE
// ============================================

export const EASINGS = {
  // Most commonly used
  smooth: easeSmooth,
  inOut: easeInOut,
  out: easeOut,
  in: easeIn,
  linear: linear,
  
  // Quad
  inQuad: easeInQuad,
  outQuad: easeOutQuad,
  inOutQuad: easeInOutQuad,
  
  // Cubic
  inCubic: easeInCubic,
  outCubic: easeOutCubic,
  inOutCubic: easeInOutCubic,
  
  // Sine
  inSine: easeInSine,
  outSine: easeOutSine,
  inOutSine: easeInOutSine,
  
  // Special effects
  inBack: easeInBack,
  outBack: easeOutBack,
  outBounce: easeOutBounce,
  outElastic: easeOutElastic,
};

// Default export
export default EASINGS;