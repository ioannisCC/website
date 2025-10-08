// app/page.js

'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Effects
import SmoothScroll from '@/components/effects/SmoothScroll';
import MouseFollowerProvider from '@/components/effects/MouseFollower';
import ColorShift, { GradientOverlay, NoiseOverlay } from '@/components/ui/ColorShift';

// UI
import ProgressBar from '@/components/ui/ProgressBar';
import ScrollHint from '@/components/ui/ScrollHint';

// Sections
import BookSection from '@/components/sections/BookSection';
import HorizontalPages from '@/components/sections/HorizontalPages';
import ExplosionSection from '@/components/sections/ExplosionSection';
import SphereFormation from '@/components/sections/SphereFormation';
import ThreeDWorld from '@/components/sections/ThreeDWorld';

// 3D Components
import Scene from '@/components/3d/Scene';
import Lighting from '@/components/3d/Lighting';
import ParticleSystem from '@/components/3d/ParticleSystem';
import Sphere from '@/components/3d/Sphere';
import FloatingCards from '@/components/3d/FloatingCards';

// Hooks
import { useScrollProgress } from '@/hooks/useScrollProgress';

/**
 * Main Portfolio Page
 * Orchestrates all sections and 3D elements
 */
export default function Portfolio() {
  const { scrollProgress } = useScrollProgress();
  const [mounted, setMounted] = useState(false);

  // Ensure client-side rendering
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 w-full h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl font-light">Loading...</div>
      </div>
    );
  }

  return (
    <MouseFollowerProvider>
      <SmoothScroll>
        <main className="relative w-full bg-black">
          {/* Background color shift */}
          <ColorShift />
          <GradientOverlay />
          <NoiseOverlay opacity={0.02} />

          {/* 3D Scene (fixed) */}
          <Scene>
            <Lighting />
            <ParticleSystem scrollProgress={scrollProgress} />
            <Sphere scrollProgress={scrollProgress} />
            <FloatingCards scrollProgress={scrollProgress} />
          </Scene>

          {/* 2D Content Sections (fixed overlays) */}
          <BookSection />
          <HorizontalPages />
          <ExplosionSection />
          <SphereFormation />
          <ThreeDWorld />

          {/* UI Elements */}
          <ProgressBar />
          <ScrollHint />

          {/* Scrollable container (creates scroll space) */}
          <ScrollContainer />
        </main>
      </SmoothScroll>
    </MouseFollowerProvider>
  );
}

/**
 * Scroll container - creates the scrollable height
 */
function ScrollContainer() {
  // Calculate total height needed
  // Each major section needs screen space
  const sections = 6; // Book, Pages, Explosion, Sphere, Projects, Future
  const totalHeight = sections * 100; // vh

  return (
    <div
      className="relative w-full pointer-events-none"
      style={{ height: `${totalHeight}vh` }}
    />
  );
}