// components/sections/BookSection.jsx

'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { SCROLL_RANGES, COLORS, CONTENT, HARDCOVER } from '@/utils/constants';
import { clamp } from '@/utils/helpers';
import { useMousePosition } from '@/hooks/useMousePosition';

/**
 * Book section with pages opening and hardcover closing
 */
export default function BookSection() {
  const { scrollProgress } = useScrollProgress();
  const { x: mouseX, y: mouseY } = useMousePosition();

  // Calculate which phase we're in
  const bookOpenRange = SCROLL_RANGES.bookOpen;
  const bookCloseRange = SCROLL_RANGES.bookClose;
  const hardcoverRange = SCROLL_RANGES.hardcover;

  const isBookOpen = scrollProgress >= bookOpenRange[0] && scrollProgress <= bookOpenRange[1];
  const isBookClosing = scrollProgress >= bookCloseRange[0] && scrollProgress <= bookCloseRange[1];
  const isHardcover = scrollProgress >= hardcoverRange[0] && scrollProgress <= hardcoverRange[1];

  // Calculate progress within each phase
  const openProgress = clamp(
    (scrollProgress - bookOpenRange[0]) / (bookOpenRange[1] - bookOpenRange[0]),
    0,
    1
  );

  const closeProgress = clamp(
    (scrollProgress - bookCloseRange[0]) / (bookCloseRange[1] - bookCloseRange[0]),
    0,
    1
  );

  const hardcoverProgress = clamp(
    (scrollProgress - hardcoverRange[0]) / (hardcoverRange[1] - hardcoverRange[0]),
    0,
    1
  );

  // Opacity for entire section
  const sectionOpacity = scrollProgress < SCROLL_RANGES.horizontalPages[0] ? 1 : 0;

  if (sectionOpacity === 0) return null;

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center z-20 pointer-events-none">
      <motion.div
        style={{ opacity: sectionOpacity }}
        transition={{ duration: 0.3 }}
      >
        {/* Book Pages (open phase) */}
        {(isBookOpen || isBookClosing) && (
          <BookPages
            openProgress={openProgress}
            closeProgress={closeProgress}
            isClosing={isBookClosing}
            mouseX={mouseX}
            mouseY={mouseY}
          />
        )}

        {/* Hardcover (close phase) */}
        {isHardcover && (
          <Hardcover
            progress={hardcoverProgress}
            mouseX={mouseX}
            mouseY={mouseY}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Book pages component
 */
function BookPages({ openProgress, closeProgress, isClosing, mouseX, mouseY }) {
  // Mouse tilt effect
  const tiltX = mouseY * 3;
  const tiltY = mouseX * 3;

  // Calculate rotation for closing
  const closeRotation = isClosing ? closeProgress * 90 : 0;

  return (
    <div
      className="relative w-[900px] h-[650px]"
      style={{
        perspective: '2000px',
        transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
      }}
    >
      {/* Left page (stays static) */}
      <motion.div
        className="absolute left-0 top-0 w-[450px] h-full rounded-l-lg shadow-2xl"
        style={{
          backgroundColor: COLORS.book.page,
          transformOrigin: 'right center',
          transform: `perspective(2000px) rotateY(-5deg)`,
        }}
      >
        <div className="p-16 font-serif" style={{ color: COLORS.book.text }}>
          <div className="text-xs mb-8 opacity-60">Chapter I</div>
          <div className="space-y-4 text-base leading-relaxed">
            <p>Athens, Greece</p>
            <p className="opacity-80">Where dreams begin...</p>
          </div>
        </div>
      </motion.div>

      {/* Right page (animates) */}
      <motion.div
        className="absolute right-0 top-0 w-[450px] h-full rounded-r-lg shadow-2xl"
        style={{
          backgroundColor: COLORS.book.page,
          transformOrigin: 'left center',
          transform: `perspective(2000px) rotateY(${5 - closeRotation}deg)`,
          opacity: isClosing ? 1 - closeProgress : 1,
        }}
      >
        <div className="p-16 font-serif" style={{ color: COLORS.book.text }}>
          {/* Letter-by-letter reveal */}
          <div className="text-5xl font-bold mb-6">
            {CONTENT.book.title.split('').map((char, i) => {
              const letterProgress = clamp(openProgress * CONTENT.book.title.length - i, 0, 1);
              return (
                <span
                  key={i}
                  style={{
                    opacity: letterProgress,
                    display: 'inline-block',
                    transition: 'opacity 0.3s ease',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              );
            })}
          </div>

          <div className="text-2xl mb-4 opacity-80">{CONTENT.book.subtitle}</div>
          <div className="text-lg leading-relaxed opacity-70">{CONTENT.book.text}</div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Hardcover component
 */
function Hardcover({ progress, mouseX, mouseY }) {
  // Mouse tilt
  const tiltX = mouseY * 5;
  const tiltY = mouseX * 5;

  return (
    <motion.div
      className="relative w-[500px] h-[700px] rounded-lg shadow-2xl"
      style={{
        backgroundColor: COLORS.book.hardcover,
        perspective: '2000px',
        transform: `perspective(2000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        opacity: progress,
        scale: 0.9 + progress * 0.1,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: progress, scale: 0.9 + progress * 0.1 }}
      transition={{ duration: 0.6, ease: [0.4, 0.0, 0.2, 1] }}
    >
      {/* Book spine (side) */}
      <div
        className="absolute left-0 top-0 w-8 h-full rounded-l-lg"
        style={{
          backgroundColor: COLORS.grays[1],
          transform: 'translateX(-100%) rotateY(-90deg)',
          transformOrigin: 'right center',
        }}
      />

      {/* Cover content */}
      <div className="flex flex-col items-center justify-center h-full p-16 text-center">
        {/* Quote */}
        <motion.p
          className="text-2xl font-serif leading-relaxed mb-8 max-w-md"
          style={{ color: COLORS.grays[8] }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: progress, y: progress > 0.5 ? 0 : 20 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          "{HARDCOVER.quote}"
        </motion.p>

        {/* Author */}
        <motion.p
          className="text-base font-light tracking-wide"
          style={{ color: COLORS.turquoise }}
          initial={{ opacity: 0 }}
          animate={{ opacity: progress > 0.7 ? 1 : 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {HARDCOVER.author}
        </motion.p>

        {/* Subtle embossed effect */}
        <div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Book texture overlay */}
      <div
        className="absolute inset-0 rounded-lg pointer-events-none opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </motion.div>
  );
}