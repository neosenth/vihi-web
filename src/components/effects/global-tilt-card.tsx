"use client";

import React, { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate} from "framer-motion";
import { useCursorPosition } from "@/hooks/use-cursor-position";
import { usePrefersReducedMotion } from "@/hooks";

interface GlobalTiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  // For parallax layers - expose tilt values
  onTiltChange?: (tilt: { x: number; y: number; magnitude: number }) => void;
}

export function GlobalTiltCard({
  children,
  className,
  intensity = 15,
  onTiltChange,
}: GlobalTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cursorPosition = useCursorPosition(); 
  const prefersReducedMotion = usePrefersReducedMotion();

  // Motion values for cursor position relative to card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  // REVERSED TILT EFFECT:
  // Card tilts AWAY from cursor (repelling effect)
  
  // When cursor is RIGHT (+X), rotate card LEFT (rotateY negative)
  // When cursor is LEFT (-X), rotate card RIGHT (rotateY positive)
  const rotateY = useTransform(mouseX, [-1, 1], [intensity, -intensity]);
  
  // When cursor is BELOW (+Y), tilt card face UP (rotateX negative)
  // When cursor is ABOVE (-Y), tilt card face DOWN (rotateX positive)
  const rotateX = useTransform(mouseY, [-1, 1], [-intensity, intensity]);

  // CORRECT SHADOWS:
  // Shadow falls OPPOSITE to where cursor is (standard lighting)
  // If cursor is on the RIGHT, shadow goes LEFT (negative X offset)
  // If cursor is BELOW, shadow goes UP (negative Y offset)
  const shadowOffsetX = useTransform(mouseX, [-1, 1], [15, -15]);
  const shadowOffsetY = useTransform(mouseY, [-1, 1], [15, -15]);
  
  // Shadow intensity based on tilt magnitude
  const shadowBlur = useTransform([mouseX, mouseY], (values: number[]) => {
    const [x = 0, y = 0] = values;
    const magnitude = Math.sqrt(x * x + y * y);
    return 20 + Math.min(magnitude, 1) * 25; // 20-45px
  });
  
  const shadowOpacity = useTransform([mouseX, mouseY], (values: number[]) => {
    const [x = 0, y = 0] = values;
    const magnitude = Math.sqrt(x * x + y * y);
    return 0.15 + Math.min(magnitude, 1) * 0.25; // 0.15-0.4
  });

  // Use drop-shadow filter to respect transparency
  const dropShadow = useMotionTemplate`drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px rgba(0, 0, 0, ${shadowOpacity}))`;

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    // Calculate cursor position relative to card center
    const deltaX = cursorPosition.x - cardCenterX;
    const deltaY = cursorPosition.y - cardCenterY;
    
    // Normalize based on distance
    const maxDistance = Math.max(window.innerWidth, window.innerHeight) * 0.3;
    const normalizedX = Math.max(-1, Math.min(1, deltaX / maxDistance));
    const normalizedY = Math.max(-1, Math.min(1, deltaY / maxDistance));

    x.set(normalizedX);
    y.set(normalizedY);

    if (onTiltChange) {
       const magnitude = Math.sqrt(normalizedX**2 + normalizedY**2);
       onTiltChange({ x: normalizedX, y: normalizedY, magnitude });
    }
  }, [cursorPosition, prefersReducedMotion, x, y, onTiltChange]);

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX: prefersReducedMotion ? 0 : rotateX,
        rotateY: prefersReducedMotion ? 0 : rotateY,
        filter: prefersReducedMotion ? "drop-shadow(0 10px 30px rgba(0,0,0,0.2))" : dropShadow,
        transformStyle: "preserve-3d",
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
