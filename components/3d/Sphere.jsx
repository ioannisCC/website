// components/3d/Sphere.jsx

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { THREE_D, SCROLL_RANGES, COLORS } from '@/utils/constants';
import { clamp, getBreathingScale } from '@/utils/helpers';
import { useMousePosition } from '@/hooks/useMousePosition';

/**
 * Main 3D Sphere component
 * Appears after particles coalesce, moves to side in 3D world
 */
export default function Sphere({ scrollProgress }) {
  const sphereRef = useRef();
  const groupRef = useRef();
  const { x: mouseX, y: mouseY } = useMousePosition();

  // Calculate opacity based on scroll
  const opacity = useMemo(() => {
    const formationStart = SCROLL_RANGES.sphereFormation[0];
    const formationEnd = SCROLL_RANGES.sphereFormation[1];
    
    if (scrollProgress < formationStart) return 0;
    if (scrollProgress < formationEnd) {
      // Fade in during formation
      return clamp((scrollProgress - formationStart) / (formationEnd - formationStart), 0, 1);
    }
    return 1;
  }, [scrollProgress]);

  // Calculate position (moves to side in 3D world)
  const position = useMemo(() => {
    const threeDStart = SCROLL_RANGES.threeDWorld[0];
    
    if (scrollProgress < threeDStart) {
      return [0, 0, 0]; // Center
    }
    
    // Move to right side
    const moveProgress = clamp((scrollProgress - threeDStart) / 0.1, 0, 1);
    const x = 4.5 * moveProgress;
    
    return [x, 0, 0];
  }, [scrollProgress]);

  // Animation loop
  useFrame((state) => {
    if (!sphereRef.current || !groupRef.current) return;

    const time = state.clock.getElapsedTime();

    // Continuous rotation
    groupRef.current.rotation.y = scrollProgress * Math.PI * 4 + time * THREE_D.sphere.rotationSpeed * 100;
    
    // Subtle X rotation
    groupRef.current.rotation.x = Math.sin(scrollProgress * Math.PI) * 0.2;

    // Breathing effect
    const breathingScale = getBreathingScale(
      time * 1000,
      4000,
      THREE_D.sphere.breathingAmount
    );
    sphereRef.current.scale.setScalar(breathingScale);

    // Mouse follow (tilt toward mouse)
    if (scrollProgress >= SCROLL_RANGES.threeDWorld[0]) {
      const targetRotationY = mouseX * 0.05;
      const targetRotationX = mouseY * 0.05;
      
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.05;
    }

    // Floating
    groupRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.3;
    groupRef.current.position.x = position[0];
  });

  if (opacity === 0) return null;

  return (
    <group ref={groupRef} position={position}>
      <group ref={sphereRef}>
        {/* Main sphere */}
        <mesh>
          <sphereGeometry args={[THREE_D.sphere.radius, THREE_D.sphere.segments, THREE_D.sphere.segments]} />
          <MeshDistortMaterial
            color={COLORS.grays[2]}
            distort={0.3}
            speed={1.5}
            roughness={0.1}
            metalness={1}
            emissive={COLORS.grays[1]}
            emissiveIntensity={0.3}
            transparent
            opacity={opacity}
          />
        </mesh>

        {/* Wireframe overlay */}
        <mesh>
          <sphereGeometry args={[THREE_D.sphere.radius + 0.05, 24, 24]} />
          <meshBasicMaterial
            color={COLORS.turquoise}
            wireframe
            transparent
            opacity={opacity * 0.08}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Simple sphere (for testing)
 */
export function SimpleSphere({ position = [0, 0, 0], radius = 1, color = COLORS.turquoise }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.8}
      />
    </mesh>
  );
}

/**
 * Orbiting particles around sphere
 */
export function OrbitingParticles({ scrollProgress, parentRef }) {
  const particlesRef = useRef();
  const particleCount = 50;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3 + Math.random();
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    
    const time = state.clock.getElapsedTime();
    particlesRef.current.rotation.y = time * 0.1;
  });

  const opacity = scrollProgress >= SCROLL_RANGES.sphereFormation[1] ? 1 : 0;

  if (opacity === 0) return null;

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color={COLORS.turquoise}
        transparent
        opacity={opacity * 0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}