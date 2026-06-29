import Link from "next/link";
import { Export } from "iconsax-reactjs";
import { cn } from "@/lib/utils";

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}

export function FooterLink({ href, children, external, className }: FooterLinkProps) {
  const baseClasses = cn(
    "text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
      >
        {children}
        <Export className="h-3 w-3" />
      </a>
    );
  }

  return (
    <Link href={href} className={baseClasses}>
      {children}
    </Link>
  );
}