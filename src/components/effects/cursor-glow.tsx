"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsMobile } from "@/hooks";

export function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Reduced spring stiffness for better performance (less CPU-intensive)
  const springConfig = { damping: 30, stiffness: 100 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  
  // Throttle using requestAnimationFrame
  const rafId = useRef<number | null>(null);
  const lastUpdate = useRef<number>(0);

  useEffect(() => {
    // Disable on mobile
    if (isMobile) return;

    let pendingUpdate = false;
    const updateCursor = (x: number, y: number) => {
      if (!pendingUpdate) {
        pendingUpdate = true;
        rafId.current = requestAnimationFrame(() => {
          cursorX.set(x);
          cursorY.set(y);
          pendingUpdate = false;
        });
      }
    };

    const moveCursor = (e: MouseEvent) => {
      const now = performance.now();
      // Throttle to max 30fps (every ~33ms) instead of every mouse move
      if (now - lastUpdate.current > 33) {
        updateCursor(e.clientX, e.clientY);
        lastUpdate.current = now;
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    queueMicrotask(() => setIsVisible(true));

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [cursorX, cursorY, isMobile]);

  // Don't render on mobile
  if (isMobile) return null;

  return (
    <motion.div
      className="fixed w-80 h-80 rounded-full pointer-events-none z-[9998] hidden md:block mix-blend-screen will-change-transform"
      style={{
        left: cursorXSpring,
        top: cursorYSpring,
        opacity: isVisible ? 1 : 0,
        background: "radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, transparent 70%)",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}
