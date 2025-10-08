// components/3d/FloatingCards.jsx

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THREE_D, SCROLL_RANGES, COLORS, PARALLAX } from '@/utils/constants';
import { clamp, random } from '@/utils/helpers';
import { useMousePosition } from '@/hooks/useMousePosition';

/**
 * Floating cards with parallax at different depths
 */
export default function FloatingCards({ scrollProgress }) {
  const { x: mouseX, y: mouseY } = useMousePosition();

  // Card configurations
  const cards = useMemo(() => [
    {
      position: [-3, 2, PARALLAX.depths.close],
      color: '#ff6b6b',
      depth: 1,
      speed: PARALLAX.speeds.close,
      rotation: 'clockwise',
      mouseInvertX: true,
      mouseInvertY: false,
    },
    {
      position: [2, -1.5, PARALLAX.depths.close],
      color: '#4ecdc4',
      depth: 1,
      speed: PARALLAX.speeds.close,
      rotation: 'counter',
      mouseInvertX: false,
      mouseInvertY: true,
    },
    {
      position: [-2.5, -2, PARALLAX.depths.mid],
      color: '#45b7d1',
      depth: 2,
      speed: PARALLAX.speeds.mid,
      rotation: 'tilt',
      mouseInvertX: true,
      mouseInvertY: true,
    },
    {
      position: [2.5, 1.5, PARALLAX.depths.mid],
      color: '#f7dc6f',
      depth: 2,
      speed: PARALLAX.speeds.mid,
      rotation: 'none',
      mouseInvertX: false,
      mouseInvertY: false,
    },
    {
      position: [0, 3, PARALLAX.depths.far],
      color: '#bb8fce',
      depth: 3,
      speed: PARALLAX.speeds.far,
      rotation: 'slow',
      mouseInvertX: false,
      mouseInvertY: false,
    },
  ], []);

  // Calculate opacity
  const opacity = useMemo(() => {
    const threeDStart = SCROLL_RANGES.threeDWorld[0];
    if (scrollProgress < threeDStart) return 0;
    return clamp((scrollProgress - threeDStart) / 0.1, 0, 1);
  }, [scrollProgress]);

  if (opacity === 0) return null;

  return (
    <group>
      {cards.map((card, index) => (
        <FloatingCard
          key={index}
          config={card}
          scrollProgress={scrollProgress}
          mouseX={mouseX}
          mouseY={mouseY}
          opacity={opacity}
        />
      ))}
    </group>
  );
}

/**
 * Individual floating card
 */
function FloatingCard({ config, scrollProgress, mouseX, mouseY, opacity }) {
  const meshRef = useRef();
  const {
    position,
    color,
    depth,
    speed,
    rotation,
    mouseInvertX,
    mouseInvertY,
  } = config;

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();

    // Horizontal parallax based on scroll
    const threeDStart = SCROLL_RANGES.threeDWorld[0];
    const scrollOffset = (scrollProgress - threeDStart) * depth * 15;
    meshRef.current.position.x = position[0] - scrollOffset;

    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(time * 0.3 + depth) * 0.3;
    meshRef.current.position.z = position[2];

    // Mouse follow
    const mouseStrength = PARALLAX.mouseStrength.medium;
    const mouseOffsetX = (mouseInvertX ? -mouseX : mouseX) * mouseStrength;
    const mouseOffsetY = (mouseInvertY ? -mouseY : mouseY) * mouseStrength;
    
    meshRef.current.position.x += mouseOffsetX * 0.1;
    meshRef.current.position.y += mouseOffsetY * 0.1;

    // Rotation based on type
    switch (rotation) {
      case 'clockwise':
        meshRef.current.rotation.z = time * 0.1;
        break;
      case 'counter':
        meshRef.current.rotation.z = -time * 0.1;
        break;
      case 'tilt':
        meshRef.current.rotation.y = Math.sin(time * 0.2) * 0.3;
        break;
      case 'slow':
        meshRef.current.rotation.y = time * 0.05;
        break;
      default:
        // No rotation
        break;
    }

    // Subtle breathing
    const breathScale = 1 + Math.sin(time * 0.5 + depth) * 0.02;
    meshRef.current.scale.setScalar(breathScale);
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[THREE_D.cards.width, THREE_D.cards.height, THREE_D.cards.depth]} />
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.9}
        emissive={color}
        emissiveIntensity={0.2}
        transparent
        opacity={opacity}
      />
      {/* Turquoise edge glow */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(THREE_D.cards.width, THREE_D.cards.height, THREE_D.cards.depth)]} />
        <lineBasicMaterial
          color={COLORS.turquoise}
          transparent
          opacity={opacity * 0.3}
        />
      </lineSegments>
    </mesh>
  );
}

/**
 * Simple card (for testing)
 */
export function SimpleCard({ position = [0, 0, 0], color = COLORS.turquoise }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.8, 1.2, 0.08]} />
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.8}
      />
    </mesh>
  );
}