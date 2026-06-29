import { cn } from "@/lib/utils";
import { type ReactNode, forwardRef } from "react";
import { Container } from "./container";

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  padding?: "none" | "sm" | "md" | "lg";
}

const paddings = {
  none: "",
  sm: "py-10 md:py-14 lg:py-16",
  md: "py-14 md:py-20 lg:py-24",
  lg: "py-20 md:py-24 lg:py-32",
};

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      children,
      className,
      containerClassName,
      id,
      size = "xl",
      padding = "md",
    },
    ref
  ) => {
    return (
      <section
        id={id}
        ref={ref}
        className={cn(paddings[padding], className)}
      >
        <Container size={size} className={containerClassName}>
          {children}
        </Container>
      </section>
    );
  }
);

Section.displayName = "Section";

// Eyebrow — small gold pill used above headings (matches the homepage)
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur-sm",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

// Section Header - Premium Style
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const alignments = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={cn("max-w-3xl mb-10 md:mb-12", alignments[align], className)}>
      {subtitle && (
        <div className="mb-4">
          <Eyebrow>{subtitle}</Eyebrow>
        </div>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground text-balance leading-relaxed md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
