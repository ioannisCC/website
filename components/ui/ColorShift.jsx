// components/ui/ColorShift.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { COLORS } from '@/utils/constants';
import { getGradientColor } from '@/utils/helpers';

/**
 * Background color shift based on scroll
 */
export default function ColorShift({ children }) {
  const { scrollProgress } = useScrollProgress();

  // Gradient through gray scale
  const backgroundColor = getGradientColor(COLORS.grays, scrollProgress);

  return (
    <motion.div
      className="fixed inset-0 w-full h-screen -z-10"
      style={{ backgroundColor }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Gradient overlay (subtle)
 */
export function GradientOverlay() {
  const { scrollProgress } = useScrollProgress();

  // Different gradient per section
  const getGradient = () => {
    if (scrollProgress < 0.2) {
      // Book - warm
      return 'radial-gradient(circle at center, rgba(212, 165, 116, 0.1) 0%, transparent 70%)';
    }
    if (scrollProgress < 0.4) {
      // Pages - neutral
      return 'radial-gradient(circle at center, rgba(255, 255, 255, 0.05) 0%, transparent 70%)';
    }
    if (scrollProgress < 0.65) {
      // Explosion/Sphere - turquoise hint
      return 'radial-gradient(circle at center, rgba(64, 224, 208, 0.1) 0%, transparent 70%)';
    }
    // 3D world - minimal
    return 'radial-gradient(circle at center, rgba(0, 0, 0, 0.2) 0%, transparent 70%)';
  };

  return (
    <div
      className="fixed inset-0 w-full h-screen -z-5 pointer-events-none transition-all duration-1000"
      style={{ background: getGradient() }}
    />
  );
}

/**
 * Vignette effect
 */
export function Vignette({ intensity = 0.3 }) {
  return (
    <div
      className="fixed inset-0 w-full h-screen -z-5 pointer-events-none"
      style={{
        background: `radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, ${intensity}) 100%)`,
      }}
    />
  );
}

/**
 * Subtle noise texture overlay
 */
export function NoiseOverlay({ opacity = 0.03 }) {
  return (
    <div
      className="fixed inset-0 w-full h-screen -z-5 pointer-events-none mix-blend-overlay"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

/**
 * Animated gradient background
 */
export function AnimatedGradient() {
  const { scrollProgress } = useScrollProgress();

  return (
    <motion.div
      className="fixed inset-0 w-full h-screen -z-10"
      style={{
        background: `linear-gradient(${scrollProgress * 360}deg, ${COLORS.black} 0%, ${COLORS.grays[2]} 50%, ${COLORS.black} 100%)`,
      }}
    />
  );
}