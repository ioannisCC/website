// hooks/useBreathing.js

'use client';

import { useState, useEffect } from 'react';
import { TIMINGS, THREE_D } from '@/utils/constants';
import { getBreathingScale } from '@/utils/helpers';

/**
 * Custom hook for subtle breathing animation
 * Creates a gentle scale pulse effect
 */
export const useBreathing = (
  duration = TIMINGS.breathingCycle,
  amount = THREE_D.sphere.breathingAmount,
  delay = 0
) => {
  const [scale, setScale] = useState(1);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let animationFrameId;
    let startTime = Date.now() + delay;

    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      
      // Calculate breathing scale
      const breathingScale = getBreathingScale(elapsed, duration, amount);
      
      // Calculate phase (0-1)
      const currentPhase = ((elapsed % duration) / duration);
      
      setScale(breathingScale);
      setPhase(currentPhase);
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [duration, amount, delay]);

  return {
    scale,
    phase,  // 0-1 for custom calculations
    style: {
      transform: `scale(${scale})`,
    },
  };
};

/**
 * Breathing animation with rotation
 */
export const useBreathingRotation = (
  breathingDuration = TIMINGS.breathingCycle,
  rotationDuration = 10000,
  breathingAmount = 0.02
) => {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let animationFrameId;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      
      // Breathing
      const breathingScale = getBreathingScale(elapsed, breathingDuration, breathingAmount);
      
      // Rotation
      const rotationProgress = (elapsed % rotationDuration) / rotationDuration;
      const currentRotation = rotationProgress * 360;
      
      setScale(breathingScale);
      setRotation(currentRotation);
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [breathingDuration, rotationDuration, breathingAmount]);

  return {
    scale,
    rotation,
    style: {
      transform: `scale(${scale}) rotate(${rotation}deg)`,
    },
  };
};

/**
 * Floating animation (up and down)
 */
export const useFloating = (
  amplitude = 10,  // pixels
  duration = 4000,
  delay = 0
) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrameId;
    const startTime = Date.now() + delay;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % duration) / duration;
      const yOffset = Math.sin(progress * Math.PI * 2) * amplitude;
      
      setOffset(yOffset);
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [amplitude, duration, delay]);

  return {
    offset,
    style: {
      transform: `translateY(${offset}px)`,
    },
  };
};

/**
 * Combined breathing + floating
 */
export const useBreathingFloat = (
  breathingDuration = TIMINGS.breathingCycle,
  breathingAmount = 0.02,
  floatAmplitude = 10,
  floatDuration = 4000,
  delay = 0
) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrameId;
    const startTime = Date.now() + delay;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      
      // Breathing
      const breathingScale = getBreathingScale(elapsed, breathingDuration, breathingAmount);
      
      // Floating
      const floatProgress = (elapsed % floatDuration) / floatDuration;
      const yOffset = Math.sin(floatProgress * Math.PI * 2) * floatAmplitude;
      
      setScale(breathingScale);
      setOffset(yOffset);
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [breathingDuration, breathingAmount, floatAmplitude, floatDuration, delay]);

  return {
    scale,
    offset,
    style: {
      transform: `translateY(${offset}px) scale(${scale})`,
    },
  };
};

/**
 * Pulse effect (for highlights/emphasis)
 */
export const usePulse = (
  minScale = 1,
  maxScale = 1.1,
  duration = 1000,
  infinite = true
) => {
  const [scale, setScale] = useState(minScale);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (!isAnimating) return;

    let animationFrameId;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % duration) / duration;
      
      // Ease in-out
      const eased = progress < 0.5 
        ? 2 * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      const currentScale = minScale + (maxScale - minScale) * eased;
      setScale(currentScale);
      
      if (!infinite && elapsed >= duration) {
        setIsAnimating(false);
        setScale(minScale);
        return;
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [minScale, maxScale, duration, infinite, isAnimating]);

  return {
    scale,
    isAnimating,
    start: () => setIsAnimating(true),
    stop: () => setIsAnimating(false),
    style: {
      transform: `scale(${scale})`,
    },
  };
};

export default useBreathing;