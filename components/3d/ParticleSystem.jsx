// components/3d/ParticleSystem.jsx

'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THREE_D, SCROLL_RANGES, COLORS } from '@/utils/constants';
import { clamp, random } from '@/utils/helpers';

/**
 * Particle system that explodes and forms sphere
 */
export default function ParticleSystem({ scrollProgress }) {
  const pointsRef = useRef();
  const particleCount = THREE_D.particles.count;

  // Generate particle data (positions, velocities, colors)
  const particleData = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Original positions (on book page)
      const x = random(-2, 2);
      const y = random(-1.5, 1.5);
      const z = 0;

      originalPositions[i3] = x;
      originalPositions[i3 + 1] = y;
      originalPositions[i3 + 2] = z;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      // Random velocity for explosion
      velocities[i3] = random(-1, 1) * 3;
      velocities[i3 + 1] = random(-1, 1) * 3;
      velocities[i3 + 2] = random(-1, 1) * 3;

      // Colors (mostly white/gray, some turquoise)
      const isTurquoise = Math.random() < THREE_D.particles.turquoiseRatio;
      if (isTurquoise) {
        colors[i3] = 0.25;     // R
        colors[i3 + 1] = 0.88; // G
        colors[i3 + 2] = 0.82; // B
      } else {
        const gray = random(0.6, 1.0);
        colors[i3] = gray;
        colors[i3 + 1] = gray;
        colors[i3 + 2] = gray;
      }
    }

    return { positions, velocities, colors, originalPositions };
  }, [particleCount]);

  // Animate particles based on scroll
  useFrame(() => {
    if (!pointsRef.current) return;

    const positions = pointsRef.current.geometry.attributes.position.array;
    const { velocities, originalPositions } = particleData;

    // Calculate which phase we're in
    const explosionStart = SCROLL_RANGES.explosion[0];
    const explosionEnd = SCROLL_RANGES.explosion[1];
    const formationStart = SCROLL_RANGES.sphereFormation[0];
    const formationEnd = SCROLL_RANGES.sphereFormation[1];

    // Explosion progress (0-1)
    const explosionProgress = clamp(
      (scrollProgress - explosionStart) / (explosionEnd - explosionStart),
      0,
      1
    );

    // Formation progress (0-1)
    const formationProgress = clamp(
      (scrollProgress - formationStart) / (formationEnd - formationStart),
      0,
      1
    );

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Original position
      const origX = originalPositions[i3];
      const origY = originalPositions[i3 + 1];
      const origZ = originalPositions[i3 + 2];

      // Exploded position
      const explodedX = origX + velocities[i3] * explosionProgress * 8;
      const explodedY = origY + velocities[i3 + 1] * explosionProgress * 8;
      const explodedZ = origZ + velocities[i3 + 2] * explosionProgress * 8;

      // Sphere position
      const angle = (i / particleCount) * Math.PI * 4;
      const radius = THREE_D.sphere.radius;
      const sphereX = Math.cos(angle) * Math.cos(i * 0.1) * radius;
      const sphereY = Math.sin(i * 0.1) * radius;
      const sphereZ = Math.sin(angle) * Math.cos(i * 0.1) * radius;

      if (scrollProgress < explosionStart) {
        // On page
        positions[i3] = origX;
        positions[i3 + 1] = origY;
        positions[i3 + 2] = origZ;
      } else if (scrollProgress < formationStart) {
        // Exploding
        positions[i3] = explodedX;
        positions[i3 + 1] = explodedY;
        positions[i3 + 2] = explodedZ;
      } else {
        // Forming sphere
        positions[i3] = explodedX + (sphereX - explodedX) * formationProgress;
        positions[i3 + 1] = explodedY + (sphereY - explodedY) * formationProgress;
        positions[i3 + 2] = explodedZ + (sphereZ - explodedZ) * formationProgress;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Rotate particle system slightly
    pointsRef.current.rotation.y = scrollProgress * Math.PI * 2;
  });

  // Calculate opacity
  const opacity = useMemo(() => {
    if (scrollProgress < SCROLL_RANGES.explosion[0] - 0.05) return 0;
    if (scrollProgress > SCROLL_RANGES.threeDWorld[0]) return 0;
    return 1;
  }, [scrollProgress]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particleData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={particleData.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={THREE_D.particles.size}
        vertexColors
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}