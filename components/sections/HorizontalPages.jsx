// components/sections/HorizontalPages.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useMousePosition } from '@/hooks/useMousePosition';
import { SCROLL_RANGES, COLORS, CONTENT } from '@/utils/constants';
import { clamp } from '@/utils/helpers';

/**
 * Horizontal pages section
 * Scroll down = pages slide right
 * Each page at different depth (parallax)
 */
export default function HorizontalPages() {
  const { scrollProgress } = useScrollProgress();
  const { x: mouseX, y: mouseY } = useMousePosition();

  const [start, end] = SCROLL_RANGES.horizontalPages;

  // Section opacity
  const isActive = scrollProgress >= start && scrollProgress <= end;
  const opacity = isActive ? 1 : 0;

  // Progress within section (0-1)
  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);

  if (opacity === 0) return null;

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div
        className="relative w-full h-full"
        style={{
          opacity,
          perspective: '2000px',
        }}
      >
        {CONTENT.pages.map((page, index) => (
          <Page
            key={index}
            page={page}
            index={index}
            total={CONTENT.pages.length}
            sectionProgress={sectionProgress}
            mouseX={mouseX}
            mouseY={mouseY}
          />
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Individual page component
 */
function Page({ page, index, total, sectionProgress, mouseX, mouseY }) {
  // Calculate depth for parallax
  const baseDepth = -2; // Start depth
  const depthIncrement = -2; // Each page 2 units further back
  const depth = baseDepth + (index * depthIncrement);

  // Calculate speed multiplier (further pages move slower)
  const speedMultiplier = 1.0 - (index * 0.15);

  // Horizontal offset based on scroll
  // Pages slide from center to left as you scroll
  const baseOffset = -sectionProgress * 100 * speedMultiplier;
  const xOffset = baseOffset * 10; // Convert to pixels

  // Calculate if this page is currently "active" (centered)
  const pageCenterPoint = index / (total - 1);
  const distanceFromCenter = Math.abs(sectionProgress - pageCenterPoint);
  const isActive = distanceFromCenter < 0.15;

  // Scale and opacity based on distance
  const scale = isActive ? 1 : 0.9 + (1 - distanceFromCenter) * 0.1;
  const pageOpacity = clamp(1 - distanceFromCenter * 3, 0.3, 1);

  // Mouse tilt (subtle, varies by depth)
  const tiltStrength = 2 + index * 0.5;
  const tiltX = mouseY * tiltStrength;
  const tiltY = mouseX * tiltStrength;

  // Calculate fill progress for letters
  const letterFillProgress = clamp(
    (sectionProgress - pageCenterPoint + 0.1) / 0.2,
    0,
    1
  );

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        transform: `
          translate3d(${xOffset}px, 0, ${depth}px)
          rotateX(${tiltX}deg)
          rotateY(${tiltY}deg)
          scale(${scale})
        `,
        opacity: pageOpacity,
        transformStyle: 'preserve-3d',
        zIndex: total - index, // Ensure correct stacking
      }}
    >
      <div
        className="w-[800px] h-[600px] rounded-xl shadow-2xl p-16"
        style={{
          backgroundColor: COLORS.grays[1],
          border: `1px solid ${COLORS.grays[3]}`,
        }}
      >
        {/* Page number */}
        <div
          className="text-xs mb-8 font-mono"
          style={{
            color: isActive ? COLORS.turquoise : COLORS.grays[5],
            transition: 'color 0.6s ease',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* Title with letter fill */}
        <div className="text-7xl font-black mb-6 tracking-tight">
          {page.title.split('').map((char, i) => {
            const charProgress = clamp(
              letterFillProgress * page.title.length - i,
              0,
              1
            );

            return (
              <span
                key={i}
                style={{
                  color: charProgress > 0.5 ? COLORS.white : COLORS.grays[4],
                  textShadow:
                    charProgress > 0.5
                      ? `0 0 20px ${COLORS.turquoise}40`
                      : 'none',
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
        <motion.div
          className="text-3xl font-bold mb-6"
          style={{
            color: COLORS.turquoise,
            opacity: isActive ? 1 : 0.5,
          }}
        >
          {page.subtitle}
        </motion.div>

        {/* Text */}
        <motion.div
          className="text-xl leading-relaxed"
          style={{
            color: COLORS.grays[7],
            opacity: isActive ? 1 : 0.3,
          }}
        >
          {page.text}
        </motion.div>

        {/* Turquoise accent line */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 rounded-br-xl"
          style={{
            backgroundColor: COLORS.turquoise,
            width: `${isActive ? letterFillProgress * 100 : 0}%`,
            boxShadow: `0 0 10px ${COLORS.turquoise}`,
            transition: 'width 0.6s cubic-bezier(0.4, 0.0, 0.2, 1)',
          }}
        />

        {/* Breathing glow effect when active */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{
              boxShadow: `inset 0 0 40px ${COLORS.turquoise}20`,
            }}
            animate={{
              boxShadow: [
                `inset 0 0 40px ${COLORS.turquoise}20`,
                `inset 0 0 60px ${COLORS.turquoise}30`,
                `inset 0 0 40px ${COLORS.turquoise}20`,
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

/**
 * Page indicator showing which page is active
 */
export function PageIndicator() {
  const { scrollProgress } = useScrollProgress();
  const [start, end] = SCROLL_RANGES.horizontalPages;

  if (scrollProgress < start || scrollProgress > end) return null;

  const sectionProgress = clamp((scrollProgress - start) / (end - start), 0, 1);
  const currentPage = Math.round(sectionProgress * (CONTENT.pages.length - 1));

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
      {CONTENT.pages.map((_, index) => (
        <div
          key={index}
          className="w-2 h-2 rounded-full transition-all duration-300"
          style={{
            backgroundColor:
              index === currentPage ? COLORS.turquoise : COLORS.grays[4],
            transform: index === currentPage ? 'scale(1.5)' : 'scale(1)',
            opacity: index === currentPage ? 1 : 0.5,
          }}
        />
      ))}
    </div>
  );
}