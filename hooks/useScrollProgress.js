// hooks/useScrollProgress.js

'use client';

import { useState, useEffect, useCallback } from 'react';
import { clamp } from '@/utils/helpers';

/**
 * Custom hook to track scroll progress
 * Returns normalized scroll value (0-1)
 */
export const useScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [documentHeight, setDocumentHeight] = useState(0);
  const [windowHeight, setWindowHeight] = useState(0);

  const calculateProgress = useCallback(() => {
    if (typeof window === 'undefined') return;

    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    const scrollableHeight = docHeight - winHeight;
    
    const progress = scrollableHeight > 0 
      ? clamp(scrollTop / scrollableHeight, 0, 1)
      : 0;

    setScrollY(scrollTop);
    setScrollProgress(progress);
    setDocumentHeight(docHeight);
    setWindowHeight(winHeight);
  }, []);

  useEffect(() => {
    // Calculate on mount
    calculateProgress();

    // Calculate on scroll
    const handleScroll = () => {
      calculateProgress();
    };

    // Calculate on resize
    const handleResize = () => {
      calculateProgress();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [calculateProgress]);

  return {
    scrollProgress,    // 0-1 normalized
    scrollY,          // Raw scroll position
    documentHeight,   // Total document height
    windowHeight,     // Viewport height
  };
};

/**
 * Hook to get progress within a specific range
 */
export const useScrollRange = (start, end) => {
  const { scrollProgress } = useScrollProgress();
  
  const rangeProgress = (() => {
    if (scrollProgress < start) return 0;
    if (scrollProgress > end) return 1;
    return (scrollProgress - start) / (end - start);
  })();

  const isInRange = scrollProgress >= start && scrollProgress <= end;

  return {
    rangeProgress,  // 0-1 within range
    isInRange,      // Boolean
    scrollProgress, // Global 0-1
  };
};

/**
 * Hook to check if element is in viewport
 */
export const useInView = (ref, threshold = 0.1) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(ref.current);

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, threshold]);

  return isInView;
};

export default useScrollProgress;