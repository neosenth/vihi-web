"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

type SpotlightProps = {
  className?: string;
  fill?: string;
};

export const Spotlight = ({ className, fill }: SpotlightProps) => {
  const { theme, resolvedTheme } = useTheme();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check theme directly from document to ensure accurate initial state
    const checkTheme = () => {
      const isDarkMode = document.documentElement.classList.contains("dark");
      setIsDark(isDarkMode);
    };
    
    checkTheme();
    
    // Also listen to theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      const isDarkMode = resolvedTheme === "dark" || (!resolvedTheme && theme === "dark");
      setIsDark(isDarkMode);
    });
  }, [resolvedTheme, theme]);
  
  // Theme-aware fill color
  const spotlightFill = fill || (isDark ? "white" : "#000000");
  const fillOpacity = isDark ? "0.21" : "0.25";
  
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-[1] left-1/2 top-0",
        "h-[169%] w-[138%] lg:w-[84%]",
        className
      )}
      style={{
        transform: "translate(-50%, -40%)",
      }}
    >
      <svg
        className="animate-spotlight h-full w-full"
        style={{
          transformOrigin: "center center",
        }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 3787 2842"
        fill="none"
      >
      <g filter="url(#filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={spotlightFill}
          fillOpacity={fillOpacity}
        ></ellipse>
      </g>
      <defs>
        <filter
          id="filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          ></feBlend>
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          ></feGaussianBlur>
        </filter>
      </defs>
    </svg>
    </div>
  );
};
