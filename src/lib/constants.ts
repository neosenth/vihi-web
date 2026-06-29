/**
 * Site-wide constants
 */

// Site URLs
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Animation Defaults
export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
} as const;

export const ANIMATION_EASE = {
  default: [0.25, 0.1, 0.25, 1],
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  spring: [0.175, 0.885, 0.32, 1.275],
} as const;

// Breakpoints (match Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

// Z-Index Scale
export const Z_INDEX = {
  hide: -1,
  base: 0,
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  modalBackdrop: 40,
  modal: 50,
  popover: 60,
  tooltip: 70,
  toast: 80,
  max: 9999,
} as const;

// Social Links (kept in sync with src/config/site.ts)
export const SOCIAL_LINKS = {
  x: "https://x.com/vihi_app",
  linkedin: "https://www.linkedin.com/company/neosenth",
  instagram: "https://instagram.com/vihi_app",
} as const;