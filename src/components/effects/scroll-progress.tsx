"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // Reduced spring stiffness for better performance
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 40,
    restDelta: 0.005, // Increased threshold for less frequent updates
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 origin-left z-[9999] will-change-transform"
      style={{ scaleX }}
    />
  );
}