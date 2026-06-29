"use client";

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  variant?: "default" | "ghost" | "outline";
}

export function ThemeToggle({ className, variant = "ghost" }: ThemeToggleProps) {
  return (
    <AnimatedThemeToggler
      type="button"
      className={cn(buttonVariants({ variant, size: "icon" }), "relative", className)}
    />
  );
}

export function ThemeToggleSimple({ className }: { className?: string }) {
  return <ThemeToggle className={className} />;
}
