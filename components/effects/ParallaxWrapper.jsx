// components/effects/ParallaxWrapper.jsx

'use client';

import { useRef, useEffect, useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useMousePosition } from '@/hooks/useMousePosition';

/**
 * Parallax wrapper component
 * Applies parallax effect based on scroll and/or mouse
 */
export default function ParallaxWrapper({
  children,
  speed = 1,              // Scroll speed multiplier
  depth = 0,              // Z-depth
  mouseStrength = 0,      // Mouse parallax strength
  invertMouseX = false,
  invertMouseY = false,
  horizontal = false,     // Horizontal parallax
  className = '',
}) {
  const ref = useRef(null);
  const { scrollY } = useScrollProgress();
  const { x: mouseX, y: mouseY } = useMousePosition();
  const [transform, setTransform] = useState({ x: 0, y: 0, z: depth });

  useEffect(() => {
    // Scroll-based parallax
    let scrollOffsetX = 0;
    let scrollOffsetY = 0;
    
    if (horizontal) {
      scrollOffsetX = scrollY * speed;
    } else {
      scrollOffsetY = -scrollY * speed;
    }

    // Mouse-based parallax
    const mouseOffsetX = mouseStrength
      ? (invertMouseX ? -mouseX : mouseX) * mouseStrength
      : 0;
    
    const mouseOffsetY = mouseStrength
      ? (invertMouseY ? -mouseY : mouseY) * mouseStrength
      : 0;

    setTransform({
      x: scrollOffsetX + mouseOffsetX,
      y: scrollOffsetY + mouseOffsetY,
      z: depth,
    });
  }, [scrollY, speed, mouseX, mouseY, mouseStrength, depth, invertMouseX, invertMouseY, horizontal]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, ${transform.z}px)`,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Multi-layer parallax container
 */
export function ParallaxLayer({
  children,
  layer = 0,        // Layer index (0 = base, negative = back, positive = front)
  className = '',
}) {
  const { scrollY } = useScrollProgress();
  const { x: mouseX, y: mouseY } = useMousePosition();
  
  // Calculate speed based on layer
  // Closer layers (positive) move faster
  // Further layers (negative) move slower
  const scrollSpeed = 1 + (layer * 0.3);
  const mouseSpeed = 5 + (layer * 2);
  
  const scrollOffset = -scrollY * scrollSpeed;
  const mouseOffsetX = mouseX * mouseSpeed;
  const mouseOffsetY = mouseY * mouseSpeed;
  
  const zDepth = layer * -5; // Each layer 5px apart

  return (
    <div
      className={className}
      style={{
        transform: `translate3d(${mouseOffsetX}px, ${scrollOffset + mouseOffsetY}px, ${zDepth}px)`,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Horizontal parallax (content moves right as you scroll down)
 */
export function HorizontalParallax({
  children,
  speed = 1,
  className = '',
}) {
  const { scrollY } = useScrollProgress();
  const xOffset = scrollY * speed;

  return (
    <div
      className={className}
      style={{
        transform: `translate3d(${xOffset}px, 0, 0)`,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Mouse tilt effect (3D rotation based on mouse)
 */
export function MouseTilt({
  children,
  maxTilt = 15,
  className = '',
}) {
  const { x, y } = useMousePosition();
  
  const rotateY = x * maxTilt;
  const rotateX = -y * maxTilt;

  return (
    <div
      className={className}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}