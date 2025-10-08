// components/3d/Scene.jsx

'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { THREE_D } from '@/utils/constants';

/**
 * Main 3D Scene wrapper
 * Provides Canvas with optimal settings
 */
export default function Scene({ children, className = '' }) {
  return (
    <div className={`fixed inset-0 w-full h-screen ${className}`}>
      <Canvas
        camera={{
          position: THREE_D.camera.position,
          fov: THREE_D.camera.fov,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]} // Device pixel ratio
        performance={{ min: 0.5 }} // Performance management
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}

/**
 * Loading fallback for 3D content
 */
export function SceneLoader() {
  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center bg-black">
      <div className="text-white text-xl font-light">Loading...</div>
    </div>
  );
}