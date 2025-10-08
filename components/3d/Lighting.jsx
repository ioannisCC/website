// components/3d/Lighting.jsx

'use client';

/**
 * Lighting setup for 3D scene
 * Provides ambient, point, and spot lights
 */
export default function Lighting() {
  return (
    <>
      {/* Ambient light - general illumination */}
      <ambientLight intensity={0.4} />

      {/* Point lights - specific light sources */}
      <pointLight
        position={[10, 10, 10]}
        intensity={1.5}
        color="#ffffff"
      />
      
      <pointLight
        position={[-10, -10, -10]}
        intensity={0.8}
        color="#6688ff"
      />

      {/* Spot light - focused illumination */}
      <spotLight
        position={[0, 15, 10]}
        angle={0.4}
        penumbra={1}
        intensity={2}
        castShadow={false}
      />

      {/* Rim light - subtle edge lighting */}
      <pointLight
        position={[5, 0, -10]}
        intensity={0.5}
        color="#40e0d0" // Turquoise
      />
    </>
  );
}

/**
 * Minimal lighting (for darker scenes)
 */
export function MinimalLighting() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} />
    </>
  );
}

/**
 * Dramatic lighting (high contrast)
 */
export function DramaticLighting() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <spotLight
        position={[0, 20, 0]}
        angle={0.5}
        penumbra={1}
        intensity={3}
        color="#ffffff"
      />
      <pointLight
        position={[-15, 0, 0]}
        intensity={0.5}
        color="#40e0d0"
      />
    </>
  );
}