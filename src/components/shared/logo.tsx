import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { logo: 36, text: "text-lg", subtext: "text-[10px]" },
  md: { logo: 44, text: "text-xl", subtext: "text-xs" },
  lg: { logo: 52, text: "text-2xl", subtext: "text-sm" },
};

export function Logo({ className, showText = true, size = "md" }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 transition-opacity hover:opacity-80",
        className
      )}
    >
      {/* ViHi Logo Image */}
      <Image
        src="/images/app/vihi-brand-logo.png"
        alt="ViHi"
        width={sizes[size].logo}
        height={sizes[size].logo}
        className="h-auto rounded-md"
        priority
      />

      {showText && (
        <span className="flex flex-col leading-none">
          <span className={cn("font-bold tracking-tight text-foreground", sizes[size].text)}>
            ViHi
          </span>
          <span className={cn("mt-1 font-medium tracking-wide text-muted-foreground", sizes[size].subtext)}>
            by Neosenth
          </span>
        </span>
      )}
    </Link>
  );
}

// Icon only version (just the logo image)
export function LogoIcon({ className, size = "md" }: Omit<LogoProps, "showText">) {
  return <Logo className={className} showText={false} size={size} />;
}
