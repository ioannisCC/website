// hooks/useMousePosition.js

'use client';

import { useState, useEffect, useCallback } from 'react';
import { smoothDamp } from '@/utils/helpers';
import { TIMINGS } from '@/utils/constants';

/**
 * Custom hook to track mouse position
 * Returns normalized coordinates (-1 to 1)
 */
export const useMousePosition = (smooth = true) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [rawPosition, setRawPosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId;
    let animationFrameId;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (event) => {
      // Normalize to -1 to 1 range
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;

      setRawPosition({ x, y });
      setIsMoving(true);

      // Clear previous timeout
      clearTimeout(timeoutId);
      
      // Set new timeout to detect when mouse stops
      timeoutId = setTimeout(() => {
        setIsMoving(false);
      }, 100);
    };

    // Smooth animation loop
    const animate = () => {
      if (smooth) {
        currentX = smoothDamp(currentX, rawPosition.x, TIMINGS.mouseSmoothing);
        currentY = smoothDamp(currentY, rawPosition.y, TIMINGS.mouseSmoothing);
        setMousePosition({ x: currentX, y: currentY });
      } else {
        setMousePosition(rawPosition);
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    if (smooth) {
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [smooth, rawPosition.x, rawPosition.y]);

  return {
    x: mousePosition.x,           // -1 to 1
    y: mousePosition.y,           // -1 to 1
    rawX: rawPosition.x,          // -1 to 1 (not smoothed)
    rawY: rawPosition.y,          // -1 to 1 (not smoothed)
    isMoving,                     // Boolean
    centerX: mousePosition.x * window.innerWidth / 2,   // Pixel position
    centerY: mousePosition.y * window.innerHeight / 2,  // Pixel position
  };
};

/**
 * Hook for mouse distance from center
 */
export const useMouseDistance = () => {
  const { x, y } = useMousePosition();
  
  const distance = Math.sqrt(x * x + y * y);
  const angle = Math.atan2(y, x);
  
  return {
    distance,  // 0 to ~1.4 (corner distance)
    angle,     // Radians
    x,
    y,
  };
};

export default useMousePosition;