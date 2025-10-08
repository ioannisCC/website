// utils/constants.js

// ============================================
// COLOR PALETTE - Black/White/Turquoise
// ============================================
export const COLORS = {
  black: '#000000',
  white: '#ffffff',
  turquoise: '#40e0d0',
  turquoiseDark: '#2dc4b8',
  
  // Gray gradient scale (for color shifting)
  grays: [
    '#000000', // 0% - Pure black
    '#0a0a0a', // 10%
    '#1a1a1a', // 20%
    '#2a2a2a', // 30%
    '#404040', // 40%
    '#5a5a5a', // 50%
    '#808080', // 60%
    '#b0b0b0', // 70%
    '#d0d0d0', // 80%
    '#e8e8e8', // 90%
    '#ffffff', // 100% - Pure white
  ],
  
  // Book section colors
  book: {
    page: '#f5f1e8',
    text: '#2a2520',
    hardcover: '#1a1a1a',
  },
};

// ============================================
// ANIMATION TIMINGS (milliseconds)
// ============================================
export const TIMINGS = {
  // Book section
  pageOpen: 1200,
  pageClose: 1000,
  hardcoverReveal: 800,
  
  // Explosion
  explosion: 2500,
  particleScatter: 2000,
  
  // Sphere formation
  sphereCoalesce: 3000,
  sphereRotation: 5000, // One full rotation
  
  // Text animations
  letterReveal: 400,
  letterStagger: 50,
  
  // Breathing
  breathingCycle: 4000,
  
  // Mouse follow (smoothing)
  mouseSmoothing: 0.1,
};

// ============================================
// SCROLL RANGES (percentage 0-1)
// ============================================
export const SCROLL_RANGES = {
  bookOpen: [0, 0.12],
  bookClose: [0.12, 0.18],
  hardcover: [0.18, 0.20],
  
  horizontalPages: [0.20, 0.40],
  
  explosion: [0.40, 0.50],
  
  sphereFormation: [0.50, 0.65],
  
  threeDWorld: [0.65, 1.0],
  projects: [0.65, 0.85],
  future: [0.85, 1.0],
};

// ============================================
// PARALLAX DEPTHS & SPEEDS
// ============================================
export const PARALLAX = {
  // Z-depth layers
  depths: {
    veryClose: 10,
    close: 5,
    base: 0,
    mid: -5,
    far: -10,
    veryFar: -15,
  },
  
  // Scroll speed multipliers
  speeds: {
    veryClose: 1.8,
    close: 1.3,
    base: 1.0,
    mid: 0.7,
    far: 0.4,
    veryFar: 0.2,
  },
  
  // Mouse follow strength
  mouseStrength: {
    strong: 10,
    medium: 5,
    weak: 2,
    none: 0,
  },
};

// ============================================
// 3D SETTINGS
// ============================================
export const THREE_D = {
  // Particle system
  particles: {
    count: 800,
    size: 0.03,
    turquoiseRatio: 0.2, // 20% turquoise particles
  },
  
  // Sphere
  sphere: {
    radius: 2.5,
    segments: 64,
    rotationSpeed: 0.0002, // radians per frame
    breathingAmount: 0.02, // scale variation
  },
  
  // Floating cards
  cards: {
    count: 5,
    width: 0.8,
    height: 1.2,
    depth: 0.08,
  },
  
  // Camera
  camera: {
    fov: 50,
    position: [0, 0, 10],
  },
};

// ============================================
// MOUSE FOLLOW BEHAVIORS
// ============================================
export const MOUSE_BEHAVIORS = {
  sphere: {
    type: 'follow',
    strength: 5,
    maxRotation: 0.08, // radians
  },
  
  cards: [
    { type: 'opposite-x', strength: 5 },
    { type: 'opposite-y', strength: 3 },
    { type: 'opposite-both', strength: 8 },
    { type: 'follow', strength: 2 },
    { type: 'none', strength: 0 },
  ],
};

// ============================================
// HARDCOVER QUOTE
// ============================================
export const HARDCOVER = {
  quote: "The only way to discover the limits of the possible is to go beyond them into the impossible.",
  author: "Arthur C. Clarke",
  
  // Or use your own:
  // quote: "Your personal quote here",
  // author: "— Ioannis Catargiu",
};

// ============================================
// CONTENT
// ============================================
export const CONTENT = {
  // Book section
  book: {
    title: "IOANNIS CATARGIU",
    subtitle: "Athens, 2021",
    text: "Where robotics met education, and curiosity became purpose.",
  },
  
  // Horizontal pages
  pages: [
    {
      title: "ATHENS",
      subtitle: "The Beginning",
      text: "Teaching robotics to young minds. Every lesson a new discovery.",
    },
    {
      title: "TEACHING",
      subtitle: "Building Community",
      text: "Competitions, workshops, innovation. Creating the future together.",
    },
    {
      title: "GROWING",
      subtitle: "New Challenges",
      text: "Every problem solved opens ten new questions.",
    },
    {
      title: "LEARNING",
      subtitle: "Always Evolving",
      text: "From student to teacher. The cycle continues.",
    },
  ],
  
  // 3D World sections
  sections: [
    {
      title: "STOCKHOLM",
      subtitle: "New Horizons",
      text: "Adaptation. Growth. Innovation in a new world.",
      color: '#4a90e2',
    },
    {
      title: "PROJECTS",
      subtitle: "Building Tomorrow",
      text: "Fire Detection AI · TEDx Website · Research & Development",
      color: '#ffcc44',
    },
    {
      title: "FUTURE",
      subtitle: "What Comes Next",
      text: "AI Engineer. Educator. Innovator. The journey continues.",
      color: '#ff66ff',
    },
  ],
};

// ============================================
// BREAKPOINTS
// ============================================
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
};