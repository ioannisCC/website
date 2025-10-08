// components/sections/ExplosionSection.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { SCROLL_RANGES, COLORS } from '@/utils/constants';
import { clamp } from '@/utils/helpers';

/**
 * Explosion section - transition between pages and 3D
 * Shows dramatic text while particles explode (handled by ParticleSystem in 3D)
 */
export default function ExplosionSection() {
  const { scrollProgress } = useScrollProgress();

  const [start, end] = SCROLL_RANGES.explosion;

  // Section opacity
  const isActive = scrollProgress >= start && scrollProgress <= end;
  const opacity = isActive ? 1 : 0;

  // Progress within section (0-1)
  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);

  // Text effects
  const titleOpacity = clamp(sectionProgress * 2, 0, 1) * clamp((1 - sectionProgress) * 2, 0, 1);
  const blur = Math.abs(sectionProgress - 0.5) * 6; // Max blur at edges, clear in middle

  if (opacity === 0) return null;

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div
        className="text-center px-8"
        style={{ opacity }}
      >
        {/* Main title */}
        <motion.h1
          className="text-9xl font-black mb-8 tracking-tighter"
          style={{
            color: COLORS.turquoise,
            textShadow: `0 0 60px ${COLORS.turquoise}`,
            filter: `blur(${blur}px)`,
            opacity: titleOpacity,
            transform: `scale(${1 + sectionProgress * 0.2})`,
          }}
        >
          TRANSFORMATION
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-3xl font-light max-w-2xl mx-auto"
          style={{
            color: COLORS.grays[7],
            opacity: titleOpacity * 0.8,
          }}
        >
          Knowledge explodes. Boundaries dissolve. The story evolves.
        </motion.p>

        {/* Expanding circle effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: `${sectionProgress * 200}vw`,
            height: `${sectionProgress * 200}vw`,
            border: `1px solid ${COLORS.turquoise}`,
            opacity: (1 - sectionProgress) * 0.3,
            boxShadow: `0 0 60px ${COLORS.turquoise}`,
          }}
        />

        {/* Radial lines (explosion rays) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * 360;
            const length = sectionProgress * 50;
            
            return (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  width: '2px',
                  height: `${length}vh`,
                  backgroundColor: COLORS.turquoise,
                  opacity: (1 - sectionProgress) * 0.4,
                  boxShadow: `0 0 10px ${COLORS.turquoise}`,
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: 'top center',
                }}
              />
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Minimal explosion (just text, no effects)
 */
export function MinimalExplosion() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.explosion;

  if (scrollProgress < start || scrollProgress > end) return null;

  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);
  const opacity = Math.sin(sectionProgress * Math.PI); // Fade in and out

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div
        className="text-center"
        style={{ opacity }}
      >
        <h1
          className="text-8xl font-black"
          style={{
            color: COLORS.turquoise,
            textShadow: `0 0 40px ${COLORS.turquoise}`,
          }}
        >
          TRANSFORMATION
        </h1>
      </motion.div>
    </div>
  );
}

/**
 * Glitch effect explosion
 */
export function GlitchExplosion() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.explosion;

  if (scrollProgress < start || scrollProgress > end) return null;

  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);
  
  // Glitch intensity (peaks in middle)
  const glitchIntensity = Math.sin(sectionProgress * Math.PI) * 20;

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div className="relative">
        {/* Main text */}
        <h1
          className="text-9xl font-black"
          style={{
            color: COLORS.turquoise,
          }}
        >
          TRANSFORMATION
        </h1>

        {/* Glitch layers */}
        <h1
          className="text-9xl font-black absolute top-0 left-0"
          style={{
            color: '#ff0000',
            opacity: 0.8,
            transform: `translate(${Math.random() * glitchIntensity - glitchIntensity / 2}px, ${Math.random() * glitchIntensity - glitchIntensity / 2}px)`,
            mixBlendMode: 'screen',
          }}
        >
          TRANSFORMATION
        </h1>

        <h1
          className="text-9xl font-black absolute top-0 left-0"
          style={{
            color: '#00ff00',
            opacity: 0.8,
            transform: `translate(${Math.random() * glitchIntensity - glitchIntensity / 2}px, ${Math.random() * glitchIntensity - glitchIntensity / 2}px)`,
            mixBlendMode: 'screen',
          }}
        >
          TRANSFORMATION
        </h1>
      </motion.div>
    </div>
  );
}