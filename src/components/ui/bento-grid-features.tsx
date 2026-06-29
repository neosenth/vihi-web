"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks";
import { GlowingEffect } from "@/components/ui/glowing-effect";

interface BentoCardProps {
  id: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  color: string;
  imageUrl: string;
  gridSpan?: {
    colSpan?: string;
    rowSpan?: string;
  };
  index: number;
}

export function BentoCard({
  title,
  description,
  color,
  imageUrl,
  gridSpan,
  index,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = useIsMobile();

  // 3D Tilt Effect (desktop only)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isMobile) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      style={{
        ...(isMobile ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }),
      }}
      className={cn(
        "group relative rounded-3xl overflow-hidden",
        "bg-card/50 backdrop-blur-sm",
        "border border-border/30",
        "transition-all duration-300",
        "hover:border-border/60 hover:shadow-2xl",
        "shadow-lg shadow-black/5",
        "cursor-pointer will-change-transform",
        // Grid span classes
        gridSpan?.colSpan || "col-span-1",
        gridSpan?.rowSpan || "row-span-1"
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl" style={{ zIndex: 0 }}>
        <motion.div
          className="relative w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </motion.div>
      </div>

      {/* Glowing Effect - positioned above image, below content */}
      <div className="absolute inset-0 rounded-3xl z-[2] pointer-events-none">
        <GlowingEffect
          className="rounded-3xl"
          disabled={false}
          glow={false}
          borderWidth={3}
          spread={50}
          blur={4}
          movementDuration={1.2}
          inactiveZone={0.4}
          proximity={100}
        />
      </div>

      {/* Content */}
      <div className="relative z-[3] h-full flex flex-col justify-end p-4 md:p-5">
        {/* Modern Glassmorphism Background - Static */}
        <div className="absolute inset-0 -mx-4 -my-4 md:-mx-5 md:-my-5 rounded-b-3xl overflow-hidden">
          {/* Base gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20" />
          {/* Feature color accent (subtle) */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-t opacity-20",
            color
          )} />
          {/* Strong blur effect */}
          <div className="absolute inset-0 backdrop-blur-xl backdrop-saturate-150" />
          {/* Subtle border at top of text area */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        
        {/* Text Content - Only this animates on hover */}
        <motion.div
          className="relative z-10 space-y-1.5 md:space-y-2"
          animate={{
            y: isHovered ? -3 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white drop-shadow-2xl">
            {title}
          </h3>
          <p className="text-sm md:text-base text-white/95 leading-relaxed drop-shadow-lg">
            {description}
          </p>
        </motion.div>
      </div>

    </motion.div>
  );
}

interface BentoGridProps {
  features: Array<{
    id: string;
    title: string;
    description: string;
    Icon: React.ComponentType<{ className?: string }>;
    color: string;
    imageUrl: string;
    gridSpan?: {
      colSpan?: string;
      rowSpan?: string;
    };
  }>;
}

export function BentoGrid({ features }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid gap-3 md:gap-4",
        "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        "auto-rows-[240px] md:auto-rows-[300px]",
        "max-w-5xl mx-auto"
      )}
    >
      {features.map((feature, index) => (
        <BentoCard
          key={feature.id}
          {...feature}
          index={index}
        />
      ))}
    </div>
  );
}
