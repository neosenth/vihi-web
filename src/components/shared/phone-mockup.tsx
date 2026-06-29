import { cn } from "@/lib/utils";
import Image from "next/image";

interface PhoneMockupProps {
  image: string;
  alt: string;
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
}

export function PhoneMockup({ 
  image, 
  alt, 
  className, 
  priority = false,
  size = "lg" 
}: PhoneMockupProps) {
  
  const sizes = {
    sm: "max-w-[280px]",
    md: "max-w-[320px]", 
    lg: "max-w-[380px]", // Increased from 300px
  };

  return (
    <div className={cn("relative", className)}>
      {/* iPhone 15 Pro Frame */}
      <div className={cn("relative mx-auto w-full", sizes[size])}>
        {/* Device Frame - Thinner borders */}
        <div className="relative rounded-[3rem] border-[12px] border-gray-900 bg-gray-900 shadow-2xl">
          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-0 z-10 h-7 w-36 -translate-x-1/2 rounded-b-3xl bg-gray-900" />
          
          {/* Screen - This is where your image goes */}
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.3rem] bg-white">
            <Image
              src={image}
              alt={alt}
              fill
              className="object-cover"
              priority={priority}
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>
          
          {/* Side Buttons */}
          <div className="absolute -left-[15px] top-28 h-10 w-1 rounded-l-lg bg-gray-900" />
          <div className="absolute -left-[15px] top-44 h-14 w-1 rounded-l-lg bg-gray-900" />
          <div className="absolute -left-[15px] top-64 h-14 w-1 rounded-l-lg bg-gray-900" />
          <div className="absolute -right-[15px] top-40 h-20 w-1 rounded-r-lg bg-gray-900" />
        </div>
        
        {/* Glow Effect */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-transparent to-purple-500/20 blur-3xl opacity-60" />
      </div>
    </div>
  );
}