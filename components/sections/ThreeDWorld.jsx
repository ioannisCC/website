// components/sections/ThreeDWorld.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { HorizontalParallax } from '@/components/effects/ParallaxWrapper';
import { SCROLL_RANGES, COLORS, CONTENT } from '@/utils/constants';
import { clamp } from '@/utils/helpers';

/**
 * 3D World section
 * Sphere on right side, content slides horizontally
 */
export default function ThreeDWorld() {
  const { scrollProgress } = useScrollProgress();

  const [start, end] = SCROLL_RANGES.threeDWorld;

  // Section opacity
  const isActive = scrollProgress >= start && scrollProgress <= end;
  const opacity = isActive ? 1 : 0;

  if (opacity === 0) return null;

  return (
    <div className="fixed inset-0 w-full h-screen z-20 pointer-events-none">
      <motion.div
        className="w-full h-full"
        style={{ opacity }}
      >
        {CONTENT.sections.map((section, index) => (
          <ContentSection
            key={index}
            section={section}
            index={index}
            total={CONTENT.sections.length}
            scrollProgress={scrollProgress}
          />
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Individual content section
 */
function ContentSection({ section, index, total, scrollProgress }) {
  const threeDStart = SCROLL_RANGES.threeDWorld[0];
  const threeDEnd = SCROLL_RANGES.threeDWorld[1];
  
  // Calculate section-specific range
  const sectionDuration = (threeDEnd - threeDStart) / total;
  const sectionStart = threeDStart + (index * sectionDuration);
  const sectionEnd = sectionStart + sectionDuration;

  // Check if this section is active
  const isActive = scrollProgress >= sectionStart && scrollProgress <= sectionEnd;

  // Progress within this section (0-1)
  const sectionProgress = clamp(
    (scrollProgress - sectionStart) / (sectionEnd - sectionStart),
    0,
    1
  );

  // Horizontal offset (content moves right as you scroll)
  const baseOffset = (scrollProgress - threeDStart) / (threeDEnd - threeDStart);
  const xOffset = baseOffset * 200 - index * 200; // Each section offset by 200vw

  // Opacity (fade in when approaching, fade out when leaving)
  const fadeInProgress = clamp(sectionProgress * 3, 0, 1);
  const fadeOutProgress = clamp((1 - sectionProgress) * 3, 0, 1);
  const contentOpacity = Math.min(fadeInProgress, fadeOutProgress);

  // Scale (slightly smaller when not active)
  const scale = isActive ? 1 : 0.95;

  return (
    <motion.div
      className="absolute left-0 top-0 w-full h-full flex items-center pl-24 pr-[600px]"
      style={{
        transform: `translateX(${xOffset}vw) scale(${scale})`,
        opacity: contentOpacity,
      }}
    >
      <div className="max-w-3xl">
        {/* Title with letter fill */}
        <div className="text-8xl font-black mb-8 tracking-tight">
          {section.title.split('').map((char, i) => {
            const charProgress = clamp(
              sectionProgress * section.title.length - i,
              0,
              1
            );

            return (
              <span
                key={i}
                style={{
                  color: charProgress > 0.5 ? section.color : COLORS.grays[4],
                  textShadow:
                    charProgress > 0.5 ? `0 0 40px ${section.color}` : 'none',
                  display: 'inline-block',
                  transition: 'all 0.4s cubic-bezier(0.4, 0.0, 0.2, 1)',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            );
          })}
        </div>

        {/* Subtitle */}
        <motion.h2
          className="text-4xl font-bold mb-6"
          style={{
            color: section.color,
            opacity: sectionProgress > 0.3 ? 1 : 0,
          }}
        >
          {section.subtitle}
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-2xl leading-relaxed font-light"
          style={{
            color: COLORS.grays[7],
            opacity: sectionProgress > 0.5 ? 1 : 0,
          }}
        >
          {section.text}
        </motion.p>

        {/* Progress line */}
        <motion.div
          className="mt-8 h-1 rounded-full"
          style={{
            backgroundColor: section.color,
            width: `${sectionProgress * 100}%`,
            boxShadow: `0 0 10px ${section.color}`,
          }}
        />

        {/* Section indicator */}
        <motion.div
          className="mt-6 text-sm font-mono"
          style={{
            color: COLORS.grays[6],
            opacity: sectionProgress > 0.2 ? 1 : 0,
          }}
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * Simple 3D world (minimal version)
 */
export function SimpleThreeDWorld() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.threeDWorld;

  if (scrollProgress < start || scrollProgress > end) return null;

  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center pl-24 pr-96 z-20 pointer-events-none">
      <div className="max-w-3xl">
        <h1
          className="text-8xl font-black mb-6"
          style={{
            color: COLORS.turquoise,
            textShadow: `0 0 40px ${COLORS.turquoise}`,
            opacity: sectionProgress,
          }}
        >
          PROJECTS
        </h1>
        <p className="text-2xl" style={{ color: COLORS.grays[7], opacity: sectionProgress }}>
          Building Tomorrow
        </p>
      </div>
    </div>
  );
}

/**
 * Vertical layout (alternative)
 */
export function VerticalThreeDWorld() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.threeDWorld;

  if (scrollProgress < start || scrollProgress > end) return null;

  return (
    <div className="fixed inset-0 w-full h-screen z-20 pointer-events-none">
      {CONTENT.sections.map((section, index) => {
        const sectionDuration = (end - start) / CONTENT.sections.length;
        const sectionStart = start + index * sectionDuration;
        const sectionEnd = sectionStart + sectionDuration;

        const isActive = scrollProgress >= sectionStart && scrollProgress <= sectionEnd;
        const opacity = isActive ? 1 : 0;

        return (
          <motion.div
            key={index}
            className="absolute inset-0 flex items-center justify-center px-16"
            style={{ opacity }}
          >
            <div className="text-center max-w-4xl">
              <h1 className="text-8xl font-black mb-6" style={{ color: section.color }}>
                {section.title}
              </h1>
              <h2 className="text-4xl font-bold mb-4" style={{ color: COLORS.turquoise }}>
                {section.subtitle}
              </h2>
              <p className="text-2xl" style={{ color: COLORS.grays[7] }}>
                {section.text}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}