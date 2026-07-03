/**
 * Global TypeScript types
 */

// Navigation
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  disabled?: boolean;
}

export interface NavItemWithChildren extends NavItem {
  items?: NavItem[];
}

// Testimonials
export type TestimonialType = "client" | "provider";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating?: number;
  type?: TestimonialType; // Distinguish between client and provider testimonials
}

// Features
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string; // NEW: For gradient colors
  image?: string;
}

// FAQ
export type FAQCategory = "general" | "clients" | "providers" | "privacy";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: FAQCategory; // NEW: Category for filtering FAQs
}

// Service Categories
export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  count?: number;
}

// Stats
export interface Stat {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description?: string;
}

// Waitlist
export type WaitlistUserType = "client" | "provider";

export interface WaitlistFormData {
  email: string;
  name?: string;
  userType?: WaitlistUserType; // Distinguish between clients and providers
  company?: string;
  role?: string;
  skills?: string; // For providers
  hourlyRate?: string; // For providers
  lookingFor?: string; // NEW: What they're looking for
  companySize?: string;
  challenge?: string;
}

export interface WaitlistResponse {
  success: boolean;
  message?: string;
  error?: string;
}

// Social Links
export interface SocialLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

// Footer
export interface FooterSection {
  title: string;
  links: NavItem[];
}

// Animation
export interface AnimationProps {
  delay?: number;
  duration?: number;
  once?: boolean;
}

// Component variants
export type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link";
export type ButtonSize = "default" | "sm" | "lg" | "icon";

// Theme
export type Theme = "light" | "dark" | "system";

// Status
export type Status = "idle" | "loading" | "success" | "error";

// App Screens (for mockup images)
export interface AppScreen {
  id: string;
  title: string;
  description: string;
  image: string;
  step?: number;
}

// Blog types
export type { BlogPost, BlogFrontmatter } from "./blog";