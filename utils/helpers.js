// utils/helpers.js

/**
 * Clamp a value between min and max
 */
export const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Linear interpolation between two values
 */
export const lerp = (start, end, factor) => {
  return start + (end - start) * factor;
};

/**
 * Map a value from one range to another
 */
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

/**
 * Normalize a value from a range to 0-1
 */
export const normalize = (value, min, max) => {
  return (value - min) / (max - min);
};

/**
 * Check if value is within a range
 */
export const inRange = (value, start, end) => {
  return value >= start && value <= end;
};

/**
 * Get progress within a range (returns 0-1)
 */
export const getProgress = (value, start, end) => {
  if (value <= start) return 0;
  if (value >= end) return 1;
  return (value - start) / (end - start);
};

/**
 * Smooth step interpolation (ease in/out)
 */
export const smoothStep = (value, min, max) => {
  const x = clamp((value - min) / (max - min), 0, 1);
  return x * x * (3 - 2 * x);
};

/**
 * Convert degrees to radians
 */
export const degToRad = (degrees) => {
  return (degrees * Math.PI) / 180;
};

/**
 * Convert radians to degrees
 */
export const radToDeg = (radians) => {
  return (radians * 180) / Math.PI;
};

/**
 * Random number between min and max
 */
export const random = (min, max) => {
  return Math.random() * (max - min) + min;
};

/**
 * Random integer between min and max (inclusive)
 */
export const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Random element from array
 */
export const randomElement = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

/**
 * Calculate distance between two points (2D)
 */
export const distance2D = (x1, y1, x2, y2) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Calculate distance between two points (3D)
 */
export const distance3D = (x1, y1, z1, x2, y2, z2) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dz = z2 - z1;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
};

/**
 * Smooth damp (smooth follow with velocity)
 * Returns new position
 */
export const smoothDamp = (current, target, smoothing = 0.1) => {
  return current + (target - current) * smoothing;
};

/**
 * Get color from gradient based on progress (0-1)
 */
export const getGradientColor = (colors, progress) => {
  const scaledProgress = progress * (colors.length - 1);
  const index = Math.floor(scaledProgress);
  const nextIndex = Math.min(index + 1, colors.length - 1);
  const factor = scaledProgress - index;
  
  return lerpColor(colors[index], colors[nextIndex], factor);
};

/**
 * Interpolate between two hex colors
 */
export const lerpColor = (color1, color2, factor) => {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);
  
  const r = Math.round(lerp(c1.r, c2.r, factor));
  const g = Math.round(lerp(c1.g, c2.g, factor));
  const b = Math.round(lerp(c1.b, c2.b, factor));
  
  return rgbToHex(r, g, b);
};

/**
 * Convert hex color to RGB
 */
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

/**
 * Convert RGB to hex color
 */
export const rgbToHex = (r, g, b) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Check if device is mobile
 */
export const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

/**
 * Check if device supports touch
 */
export const isTouchDevice = () => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

/**
 * Get viewport dimensions
 */
export const getViewport = () => {
  if (typeof window === 'undefined') return { width: 0, height: 0 };
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
};

/**
 * Wrap angle to -PI to PI range
 */
export const wrapAngle = (angle) => {
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
};

/**
 * Calculate breathing scale (for subtle pulse effect)
 */
export const getBreathingScale = (time, duration = 4000, amount = 0.02) => {
  const phase = (time % duration) / duration;
  const sine = Math.sin(phase * Math.PI * 2);
  return 1 + sine * amount;
};