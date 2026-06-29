import { cn } from "@/lib/utils";
import React from "react";

export function DotBackground() {
  return (
    <>
      {/* Warm dot grid layer (Lumé) */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none",
          "[background-size:22px_22px]",
          "[background-image:radial-gradient(rgba(74,52,20,0.07)_1px,transparent_1px)]",
          "dark:[background-image:radial-gradient(rgba(232,210,170,0.06)_1px,transparent_1px)]",
        )}
      />
      {/* Radial mask fades the dots into the warm background at the edges */}
      <div className="pointer-events-none absolute inset-0 bg-[#F1EADC] [mask-image:radial-gradient(ellipse_at_center,transparent_12%,black_85%)] dark:bg-[#141009]"></div>
    </>
  );
}
