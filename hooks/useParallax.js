// hooks/useParallax.js

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useScrollProgress } from './useScrollProgress';
import { useMousePosition } from './useMousePosition';
import { PARALLAX } from '@/utils/constants';
import { mapRange, clamp } from '@/utils/helpers';

/**
 * Custom hook for parallax effect based on scroll
 */
export const useParallax = (speed = 1, depth = 0) => {
  const { scrollProgress, scrollY } = useScrollProgress();
  const [transform, setTransform] = useState({ x: 0, y: 0, z: depth });

  useEffect(() => {
    // Calculate Y offset based on scroll and speed
    const yOffset = -scrollY * speed;
    
    setTransform({
      x: 0,
      y: yOffset,
      z: depth,
    });
  }, [scrollY, speed, depth]);

  return {
    transform,
    style: {
      transform: `translate3d(${transform.x}px, ${transform.y}px, ${transform.z}px)`,
    },
  };
};

/**
 * Hook for mouse-based parallax
 */
export const useMouseParallax = (strength = 10, invertX = false, invertY = false) => {
  const { x, y } = useMousePosition();
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const xOffset = (invertX ? -x : x) * strength;
    const yOffset = (invertY ? -y : y) * strength;
    
    setTransform({ x: xOffset, y: yOffset });
  }, [x, y, strength, invertX, invertY]);

  return {
    transform,
    style: {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    },
  };
};

/**
 * Combined parallax (scroll + mouse)
 */
export const useCombinedParallax = (
  scrollSpeed = 1,
  mouseStrength = 5,
  depth = 0,
  invertMouseX = false,
  invertMouseY = false
) => {
  const { scrollProgress, scrollY } = useScrollProgress();
  const { x: mouseX, y: mouseY } = useMousePosition();
  const [transform, setTransform] = useState({ x: 0, y: 0, z: depth });

  useEffect(() => {
    // Scroll-based movement
    const scrollOffset = -scrollY * scrollSpeed;
    
    // Mouse-based movement
    const mouseXOffset = (invertMouseX ? -mouseX : mouseX) * mouseStrength;
    const mouseYOffset = (invertMouseY ? -mouseY : mouseY) * mouseStrength;
    
    setTransform({
      x: mouseXOffset,
      y: scrollOffset + mouseYOffset,
      z: depth,
    });
  }, [scrollY, scrollSpeed, mouseX, mouseY, mouseStrength, depth, invertMouseX, invertMouseY]);

  return {
    transform,
    style: {
      transform: `translate3d(${transform.x}px, ${transform.y}px, ${transform.z}px)`,
    },
  };
};

/**
 * Parallax for specific scroll range
 */
export const useRangeParallax = (start, end, maxOffset = 100) => {
  const { scrollProgress } = useScrollProgress();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (scrollProgress < start) {
      setOffset(0);
    } else if (scrollProgress > end) {
      setOffset(maxOffset);
    } else {
      const progress = (scrollProgress - start) / (end - start);
      setOffset(progress * maxOffset);
    }
  }, [scrollProgress, start, end, maxOffset]);

  return {
    offset,
    style: {
      transform: `translateY(${offset}px)`,
    },
  };
};

/**
 * 3D tilt effect based on mouse
 */
export const useMouseTilt = (maxTilt = 15) => {
  const { x, y } = useMousePosition();
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const rotateY = x * maxTilt;  // Left/right tilt
    const rotateX = -y * maxTilt; // Up/down tilt (inverted)
    
    setRotation({ x: rotateX, y: rotateY });
  }, [x, y, maxTilt]);

  return {
    rotation,
    style: {
      transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
    },
  };
};

/**
 * Multi-layer parallax with depth
 */
export const useMultiLayerParallax = (layers = []) => {
  const { scrollY } = useScrollProgress();
  const { x: mouseX, y: mouseY } = useMousePosition();
  const [layerTransforms, setLayerTransforms] = useState([]);

  useEffect(() => {
    const transforms = layers.map((layer) => {
      const {
        scrollSpeed = 1,
        mouseStrength = 5,
        depth = 0,
        invertMouseX = false,
        invertMouseY = false,
      } = layer;

      // Scroll offset
      const scrollOffset = -scrollY * scrollSpeed;
      
      // Mouse offset
      const mouseXOffset = (invertMouseX ? -mouseX : mouseX) * mouseStrength;
      const mouseYOffset = (invertMouseY ? -mouseY : mouseY) * mouseStrength;

      return {
        x: mouseXOffset,
        y: scrollOffset + mouseYOffset,
        z: depth,
      };
    });

    setLayerTransforms(transforms);
  }, [scrollY, mouseX, mouseY, layers]);

  return layerTransforms.map((transform) => ({
    transform,
    style: {
      transform: `translate3d(${transform.x}px, ${transform.y}px, ${transform.z}px)`,
    },
  }));
};

/**
 * Horizontal parallax (for horizontal scroll effect)
 */
export const useHorizontalParallax = (speed = 1, depth = 0) => {
  const { scrollProgress, scrollY } = useScrollProgress();
  const [transform, setTransform] = useState({ x: 0, y: 0, z: depth });

  useEffect(() => {
    // Move horizontally based on vertical scroll
    const xOffset = scrollY * speed;
    
    setTransform({
      x: xOffset,
      y: 0,
      z: depth,
    });
  }, [scrollY, speed, depth]);

  return {
    transform,
    style: {
      transform: `translate3d(${transform.x}px, ${transform.y}px, ${transform.z}px)`,
    },
  };
};

export default useParallax;