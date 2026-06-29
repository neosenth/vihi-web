"use client";

import { useRef, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks";

interface TextRevealProps {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  delay?: number;
  staggerDelay?: number;
  once?: boolean;
  by?: "word" | "character" | "line";
}

export function TextReveal({
  children,
  className,
  style,
  as: Component = "p",
  delay = 0,
  staggerDelay = 0.03,
  once = true,
  by = "word",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-10%" });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  // Extract text-related classes (font size, weight, etc.) to apply to inner text elements
  // This ensures text styling is properly applied to the actual text content
  const textClasses = useMemo(() => {
    if (!className) return "";
    
    // Extract text size, font weight, and other text-related classes
    const textRelatedRegex = /\b(text-(?:xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl|\[[^\]]+\])|font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)|tracking-(?:tighter|tight|normal|wide|wider|widest)|leading-(?:none|tight|snug|normal|relaxed|loose|[0-9]+))\b/g;
    const matches = className.match(textRelatedRegex);
    return matches ? matches.join(" ") : "";
  }, [className]);

  // Simplified animation on mobile or reduced motion
  if (prefersReducedMotion) {
    return <Component className={className}>{children}</Component>;
  }

  // Split text based on 'by' prop
  const elements = by === "character" 
    ? children.split("") 
    : by === "line"
    ? children.split("\n")
    : children.split(" ");

  // Reduced stagger on mobile
  const actualStagger = isMobile ? staggerDelay * 2 : staggerDelay;

  return (
    <Component ref={ref} className={cn("overflow-hidden", className)} style={style}>
      <span className="sr-only">{children}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          visible: {
            transition: {
              staggerChildren: actualStagger,
              delayChildren: delay,
            },
          },
          hidden: {},
        }}
        className={cn("inline", textClasses)}
        style={style}
      >
        {elements.map((element, index) => (
          <span key={index} className="inline-block overflow-hidden">
            <motion.span
              className={cn("inline-block", textClasses)}
              variants={{
                hidden: { 
                  y: "100%", 
                  opacity: 0,
                  rotateX: -80,
                },
                visible: { 
                  y: 0, 
                  opacity: 1,
                  rotateX: 0,
                  transition: {
                    duration: isMobile ? 0.4 : 0.5,
                    ease: [0.25, 0.4, 0.25, 1],
                  },
                },
              }}
            >
              {element}
              {by === "word" && index < elements.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
}

// Simpler fade-up text for descriptions
interface FadeUpTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function FadeUpText({ 
  children, 
  className, 
  delay = 0,
  duration = 0.6 
}: FadeUpTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ 
        duration: isMobile ? duration * 0.7 : duration, 
        delay,
        ease: [0.25, 0.4, 0.25, 1] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}