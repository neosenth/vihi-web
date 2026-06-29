"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  external?: boolean;
}

export function NavLink({ href, children, className, onClick, external }: NavLinkProps) {
  const pathname = usePathname();
  
  // Check if link is active
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
  
  // Handle hash links (smooth scroll)
  const isHashLink = href.startsWith("#");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHashLink) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    onClick?.();
  };

  const baseClasses = cn(
    "relative text-sm font-medium transition-colors hover:text-primary",
    isActive ? "text-foreground" : "text-muted-foreground",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClasses} onClick={handleClick}>
      {children}
      {isActive && (
        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
      )}
    </Link>
  );
}