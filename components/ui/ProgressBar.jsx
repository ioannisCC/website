// components/ui/ProgressBar.jsx

'use client';

import { useMemo } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { SCROLL_RANGES, COLORS } from '@/utils/constants';
import { clamp } from '@/utils/helpers';

/**
 * Progress bar showing current section
 */
export default function ProgressBar() {
  const { scrollProgress } = useScrollProgress();

  const sections = [
    { name: 'Book', range: SCROLL_RANGES.bookOpen, color: COLORS.book.hardcover },
    { name: 'Pages', range: SCROLL_RANGES.horizontalPages, color: COLORS.grays[5] },
    { name: 'Explosion', range: SCROLL_RANGES.explosion, color: COLORS.turquoise },
    { name: 'Sphere', range: SCROLL_RANGES.sphereFormation, color: COLORS.grays[3] },
    { name: 'Projects', range: SCROLL_RANGES.projects, color: COLORS.turquoise },
    { name: 'Future', range: SCROLL_RANGES.future, color: COLORS.white },
  ];

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex gap-2">
      {sections.map((section, index) => {
        const [start, end] = section.range;
        const isActive = scrollProgress >= start && scrollProgress <= end;
        const progress = clamp((scrollProgress - start) / (end - start), 0, 1);

        return (
          <div
            key={index}
            className="relative h-1 rounded-full transition-all duration-300"
            style={{
              width: isActive ? '50px' : '20px',
              backgroundColor: isActive ? section.color : COLORS.grays[2],
              opacity: isActive ? 1 : 0.5,
            }}
          >
            {/* Fill indicator */}
            {isActive && (
              <div
                className="absolute inset-0 rounded-full transition-all duration-100"
                style={{
                  backgroundColor: section.color,
                  width: `${progress * 100}%`,
                  boxShadow: `0 0 10px ${section.color}`,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Minimal progress dots
 */
export function ProgressDots() {
  const { scrollProgress } = useScrollProgress();

  const sections = [
    SCROLL_RANGES.bookOpen,
    SCROLL_RANGES.horizontalPages,
    SCROLL_RANGES.explosion,
    SCROLL_RANGES.sphereFormation,
    SCROLL_RANGES.projects,
    SCROLL_RANGES.future,
  ];

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex gap-3">
      {sections.map((range, index) => {
        const [start, end] = range;
        const isActive = scrollProgress >= start && scrollProgress <= end;

        return (
          <div
            key={index}
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: isActive ? COLORS.turquoise : COLORS.grays[3],
              opacity: isActive ? 1 : 0.4,
              transform: isActive ? 'scale(1.5)' : 'scale(1)',
              boxShadow: isActive ? `0 0 10px ${COLORS.turquoise}` : 'none',
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Vertical progress line
 */
export function VerticalProgress() {
  const { scrollProgress } = useScrollProgress();

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 w-px h-64 bg-gray-800">
      <div
        className="w-full transition-all duration-100"
        style={{
          height: `${scrollProgress * 100}%`,
          backgroundColor: COLORS.turquoise,
          boxShadow: `0 0 10px ${COLORS.turquoise}`,
        }}
      />
    </div>
  );
}

/**
 * Percentage indicator
 */
export function ProgressPercentage() {
  const { scrollProgress } = useScrollProgress();
  const percentage = Math.round(scrollProgress * 100);

  return (
    <div className="fixed top-8 right-8 z-50 font-mono text-sm" style={{ color: COLORS.grays[6] }}>
      {percentage}%
    </div>
  );
}