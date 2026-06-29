"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface BlogContentProps {
  content: string;
  className?: string;
}

export function BlogContent({ content, className }: BlogContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Add IDs to headings for anchor links
    const headings = contentRef.current.querySelectorAll("h2, h3, h4");
    headings.forEach((heading) => {
      const id = heading.textContent
        ?.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      if (id) {
        heading.id = id;
        heading.classList.add("scroll-mt-24");
      }
    });

    // Make external links open in new tab
    const links = contentRef.current.querySelectorAll("a");
    links.forEach((link) => {
      if (link.href && !link.href.startsWith("#") && !link.href.includes(window.location.hostname)) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      }
    });
  }, [content]);

  return (
    <article
      ref={contentRef}
      className={cn("blog-content", className)}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}