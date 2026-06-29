"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks";

interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // 0.5 = slower than scroll, 1.5 = faster
  direction?: "up" | "down";
}

export function ParallaxSection({
  children,
  className,
  speed = 0.5,
  direction = "up",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const multiplier = direction === "up" ? -1 : 1;
  const actualSpeed = isMobile ? speed * 0.5 : speed; // Reduced on mobile

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, multiplier * actualSpeed * 100]
  );

  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  );
}

// Parallax Background - for gradient/color effects
interface ParallaxBackgroundProps {
  children: React.ReactNode;
  className?: string;
  bgClassName?: string;
}

export function ParallaxBackground({
  children,
  className,
  bgClassName,
}: ParallaxBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  if (prefersReducedMotion || isMobile) {
    return (
      <div ref={ref} className={cn("relative", className)}>
        <div className={cn("absolute inset-0 -z-10", bgClassName)} />
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div
        className={cn("absolute inset-0 -z-10", bgClassName)}
        style={{ opacity, scale }}
      />
      {children}
    </div>
  );
}