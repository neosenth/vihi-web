"use client";

import { useEffect, useState } from "react";
import { throttle } from "@/lib/utils";

/**
 * Hook to track scroll progress (0 to 1)
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = throttle(() => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = scrollHeight > 0 ? scrolled / scrollHeight : 0;
      setProgress(Math.min(1, Math.max(0, progress)));
    }, 50);

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return progress;
}

/**
 * Hook to detect if page has scrolled past a threshold
 */
export function useScrolled(threshold: number = 10): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = throttle(() => {
      setScrolled(window.scrollY > threshold);
    }, 50);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
}

/**
 * Hook to track scroll direction
 */
export function useScrollDirection(): "up" | "down" | null {
  const [direction, setDirection] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateDirection = throttle(() => {
      const scrollY = window.scrollY;
      
      if (scrollY > lastScrollY) {
        setDirection("down");
      } else if (scrollY < lastScrollY) {
        setDirection("up");
      }
      
      lastScrollY = scrollY;
    }, 50);

    window.addEventListener("scroll", updateDirection, { passive: true });

    return () => window.removeEventListener("scroll", updateDirection);
  }, []);

  return direction;
}