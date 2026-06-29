import { cn } from "@/lib/utils";
import Image from "next/image";

interface AppScreenshotProps {
  image: string;
  alt: string;
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  shadow?: "none" | "sm" | "md" | "lg" | "xl" | "2xl";
  rounded?: "md" | "lg" | "xl" | "2xl" | "3xl";
}

export function AppScreenshot({
  image,
  alt,
  className,
  priority = false,
  size = "xl",
  shadow = "xl",
  rounded = "2xl",
}: AppScreenshotProps) {
  const sizes = {
    sm: "max-w-[280px]",
    md: "max-w-[340px]",
    lg: "max-w-[400px]",
    xl: "max-w-[480px]",
    "2xl": "max-w-[560px]",
    full: "max-w-full w-full",
  };

  const shadows = {
    none: "",
    sm: "shadow-lg",
    md: "shadow-xl",
    lg: "shadow-2xl",
    xl: "shadow-[0_25px_60px_-15px_rgba(0,0,0,0.25)]",
    "2xl": "shadow-[0_35px_80px_-20px_rgba(0,0,0,0.35)]",
  };

  const roundedSizes = {
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
  };

  return (
    <div className={cn("relative", className)}>
      {/* Main Image Container */}
      <div
        className={cn(
          "relative mx-auto w-full overflow-hidden",
          sizes[size],
          shadows[shadow],
          roundedSizes[rounded],
          "border border-border/30",
          "bg-card"
        )}
      >
        {/* Image - Proper aspect ratio for mobile app screenshots */}
        <div className="relative aspect-[9/19]">
          <Image
            src={image}
            alt={alt}
            fill
            className="object-cover object-top"
            priority={priority}
            sizes="(max-width: 768px) 100vw, 600px"
            quality={85}
          />
        </div>
      </div>

      {/* Subtle Glow Effect */}
      <div
        className={cn(
          "absolute inset-0 -z-10",
          "bg-gradient-to-b from-primary/20 via-transparent to-purple-500/20",
          "blur-3xl opacity-40",
          "scale-125"
        )}
      />
    </div>
  );
}

export function FloatingScreenshot({
  className,
  ...props
}: AppScreenshotProps) {
  return (
    <div className={cn("transition-transform duration-500", className)}>
      <AppScreenshot {...props} />
    </div>
  );
}
















