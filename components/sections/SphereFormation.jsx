// components/sections/SphereFormation.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { SCROLL_RANGES, COLORS } from '@/utils/constants';
import { clamp } from '@/utils/helpers';

/**
 * Sphere formation section
 * Shows text while particles coalesce into sphere (3D handled by ParticleSystem)
 */
export default function SphereFormation() {
  const { scrollProgress } = useScrollProgress();

  const [start, end] = SCROLL_RANGES.sphereFormation;

  // Section opacity
  const isActive = scrollProgress >= start && scrollProgress <= end;
  const opacity = isActive ? 1 : 0;

  // Progress within section (0-1)
  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);

  // Text appears gradually
  const textOpacity = clamp(sectionProgress * 2, 0, 1);
  const textY = (1 - sectionProgress) * 50;

  if (opacity === 0) return null;

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div
        className="text-center px-8 max-w-4xl"
        style={{
          opacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        {/* Main title */}
        <motion.h1
          className="text-8xl font-black mb-8 tracking-tight"
          style={{
            color: COLORS.grays[8],
            textShadow: `0 0 40px ${COLORS.turquoise}40`,
            opacity: textOpacity,
          }}
        >
          STOCKHOLM
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          className="text-4xl font-bold mb-6"
          style={{
            color: COLORS.turquoise,
            opacity: textOpacity * 0.9,
          }}
        >
          New Horizons
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-2xl font-light leading-relaxed"
          style={{
            color: COLORS.grays[7],
            opacity: textOpacity * 0.8,
          }}
        >
          Adaptation. Growth. Innovation in a new world.
        </motion.p>

        {/* Formation progress indicator */}
        <motion.div
          className="mt-12 flex justify-center gap-2"
          style={{ opacity: textOpacity }}
        >
          {Array.from({ length: 5 }).map((_, i) => {
            const dotProgress = clamp(sectionProgress * 5 - i, 0, 1);
            return (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: COLORS.turquoise,
                  opacity: dotProgress,
                  transform: `scale(${dotProgress})`,
                  boxShadow: `0 0 10px ${COLORS.turquoise}`,
                }}
              />
            );
          })}
        </motion.div>

        {/* Circular progress */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            opacity: (1 - sectionProgress) * 0.3,
          }}
        >
          <svg width="600" height="600" viewBox="0 0 600 600">
            <circle
              cx="300"
              cy="300"
              r="250"
              fill="none"
              stroke={COLORS.turquoise}
              strokeWidth="2"
              strokeDasharray={`${sectionProgress * 1570} 1570`}
              style={{
                filter: `drop-shadow(0 0 10px ${COLORS.turquoise})`,
              }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Minimal formation (just text)
 */
export function MinimalFormation() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.sphereFormation;

  if (scrollProgress < start || scrollProgress > end) return null;

  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div
        className="text-center"
        style={{
          opacity: sectionProgress,
        }}
      >
        <h1
          className="text-8xl font-black"
          style={{
            color: COLORS.turquoise,
            textShadow: `0 0 40px ${COLORS.turquoise}`,
          }}
        >
          STOCKHOLM
        </h1>
        <p className="text-2xl mt-6" style={{ color: COLORS.grays[7] }}>
          New Horizons
        </p>
      </motion.div>
    </div>
  );
}

/**
 * Formation with orbiting elements
 */
export function OrbitingFormation() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.sphereFormation;

  if (scrollProgress < start || scrollProgress > end) return null;

  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div className="relative">
        {/* Center text */}
        <h1
          className="text-8xl font-black"
          style={{
            color: COLORS.turquoise,
            opacity: sectionProgress,
          }}
        >
          STOCKHOLM
        </h1>

        {/* Orbiting dots */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2 + sectionProgress * Math.PI * 2;
          const radius = 200 + Math.sin(sectionProgress * Math.PI) * 50;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: COLORS.turquoise,
                left: '50%',
                top: '50%',
                transform: `translate(${x}px, ${y}px)`,
                opacity: sectionProgress,
                boxShadow: `0 0 10px ${COLORS.turquoise}`,
              }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}