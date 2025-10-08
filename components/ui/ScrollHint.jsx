// components/ui/ScrollHint.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { COLORS } from '@/utils/constants';

/**
 * Scroll hint indicator (appears at start)
 */
export default function ScrollHint() {
  const { scrollProgress } = useScrollProgress();

  // Hide after scrolling
  const opacity = scrollProgress < 0.05 ? 1 : 0;

  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2"
      style={{ opacity }}
      initial={{ opacity: 0 }}
      animate={{ opacity: opacity }}
      transition={{ duration: 0.5 }}
    >
      <span className="text-sm font-light tracking-wide" style={{ color: COLORS.grays[6] }}>
        Begin the journey
      </span>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: 'easeInOut',
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke={COLORS.turquoise}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/**
 * Minimal scroll arrow
 */
export function ScrollArrow() {
  const { scrollProgress } = useScrollProgress();
  const opacity = scrollProgress < 0.05 ? 1 : 0;

  return (
    <motion.div
      className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50"
      style={{ opacity }}
    >
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="w-6 h-10 border-2 rounded-full flex justify-center pt-2" style={{ borderColor: COLORS.turquoise }}>
          <motion.div
            className="w-1 h-2 rounded-full"
            style={{ backgroundColor: COLORS.turquoise }}
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Text scroll hint with fade
 */
export function TextScrollHint({ text = "Scroll to explore" }) {
  const { scrollProgress } = useScrollProgress();
  const opacity = scrollProgress < 0.05 ? 1 : 0;

  return (
    <motion.div
      className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 text-center"
      style={{ opacity }}
    >
      <motion.p
        className="text-xs uppercase tracking-widest mb-4 font-light"
        style={{ color: COLORS.grays[6] }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        {text}
      </motion.p>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-2xl"
        style={{ color: COLORS.turquoise }}
      >
        ↓
      </motion.div>
    </motion.div>
  );
}

/**
 * Section name indicator
 */
export function SectionIndicator() {
  const { scrollProgress } = useScrollProgress();

  const getSectionName = () => {
    if (scrollProgress < 0.2) return 'Book';
    if (scrollProgress < 0.4) return 'Pages';
    if (scrollProgress < 0.5) return 'Transformation';
    if (scrollProgress < 0.65) return 'Formation';
    if (scrollProgress < 0.85) return 'Projects';
    return 'Future';
  };

  return (
    <div className="fixed top-8 left-8 z-50">
      <motion.div
        className="text-sm font-light tracking-wide"
        style={{ color: COLORS.grays[6] }}
        key={getSectionName()}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3 }}
      >
        {getSectionName()}
      </motion.div>
    </div>
  );
}