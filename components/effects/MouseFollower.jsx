// components/effects/MouseFollower.jsx

'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { smoothDamp } from '@/utils/helpers';
import { TIMINGS } from '@/utils/constants';

// Create context for mouse position
const MouseContext = createContext({
  x: 0,
  y: 0,
  rawX: 0,
  rawY: 0,
});

/**
 * Mouse follower provider
 * Tracks mouse position and provides to all children
 */
export function MouseFollowerProvider({ children }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [rawPosition, setRawPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let currentX = 0;
    let currentY = 0;
    let animationFrameId;

    const handleMouseMove = (event) => {
      // Normalize to -1 to 1 range
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      
      setRawPosition({ x, y });
    };

    // Smooth animation loop
    const animate = () => {
      currentX = smoothDamp(currentX, rawPosition.x, TIMINGS.mouseSmoothing);
      currentY = smoothDamp(currentY, rawPosition.y, TIMINGS.mouseSmoothing);
      
      setMousePosition({ x: currentX, y: currentY });
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [rawPosition.x, rawPosition.y]);

  return (
    <MouseContext.Provider
      value={{
        x: mousePosition.x,
        y: mousePosition.y,
        rawX: rawPosition.x,
        rawY: rawPosition.y,
      }}
    >
      {children}
    </MouseContext.Provider>
  );
}

/**
 * Hook to use mouse position from context
 */
export function useMouseContext() {
  const context = useContext(MouseContext);
  if (context === undefined) {
    throw new Error('useMouseContext must be used within MouseFollowerProvider');
  }
  return context;
}

/**
 * Component that follows mouse with custom behavior
 */
export function MouseFollower({ 
  children, 
  strength = 10, 
  invertX = false, 
  invertY = false,
  className = '' 
}) {
  const { x, y } = useMouseContext();
  
  const xOffset = (invertX ? -x : x) * strength;
  const yOffset = (invertY ? -y : y) * strength;

  return (
    <div
      className={className}
      style={{
        transform: `translate3d(${xOffset}px, ${yOffset}px, 0)`,
        transition: 'transform 0.1s ease-out',
      }}
    >
      {children}
    </div>
  );
}

export default MouseFollowerProvider;