"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks";

// Reduced particle count for better performance
const PARTICLE_COUNT = 6;

function seededUnit(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function FloatingParticles() {
  const [mounted, setMounted] = useState(false);
  const isMobile = useIsMobile();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Pre-calculate particle positions to avoid recalculations on every render
  // MUST be called before any conditional returns to follow Rules of Hooks
  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        initialX: seededUnit(i + 1) * 100,
        initialY: seededUnit(i + 11) * 100,
        targetY: seededUnit(i + 21) * -100,
        duration: seededUnit(i + 31) * 20 + 15,
        delay: seededUnit(i + 41) * 10,
        size: seededUnit(i + 51) * 4 + 2,
        scale: seededUnit(i + 61) * 0.5 + 0.5,
      })),
    []
  );

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  // Disable on mobile and when user prefers reduced motion
  // Use conditional rendering instead of early return to maintain hook order
  if (!mounted || isMobile || prefersReducedMotion) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/10 blur-[1px] will-change-transform"
          initial={{
            x: `${particle.initialX}vw`,
            y: `${particle.initialY}vh`,
            scale: particle.scale,
          }}
          animate={{
            y: `${particle.targetY}vh`,
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
        />
      ))}
    </div>
  );
}

