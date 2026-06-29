"use client";

import { cn } from "@/lib/utils";
import { Warning2, Refresh } from "iconsax-reactjs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ErrorFallbackProps {
  error?: Error;
  resetErrorBoundary?: () => void;
  className?: string;
  title?: string;
  description?: string;
}

export function ErrorFallback({
  error,
  resetErrorBoundary,
  className,
  title = "Something went wrong",
  description = "We're sorry, but something unexpected happened. Please try again.",
}: ErrorFallbackProps) {
  return (
    <div
      className={cn(
        "flex min-h-[400px] flex-col items-center justify-center p-8 text-center",
        className
      )}
      role="alert"
    >
      <div className="rounded-full bg-destructive/10 p-4 mb-6">
        <Warning2 className="h-8 w-8 text-destructive" />
      </div>

      <h2 className="text-2xl font-bold tracking-tight mb-2">{title}</h2>
      <p className="text-muted-foreground max-w-md mb-6">{description}</p>

      {error && process.env.NODE_ENV === "development" && (
        <pre className="mb-6 max-w-lg overflow-auto rounded-lg bg-muted p-4 text-left text-xs">
          <code>{error.message}</code>
        </pre>
      )}

      {resetErrorBoundary && (
        <Button onClick={resetErrorBoundary} variant="outline" className="gap-2">
          <Refresh className="h-4 w-4" />
          Try again
        </Button>
      )}
    </div>
  );
}

// 404 Not Found
export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="text-9xl font-bold text-muted-foreground/20">404</h1>
      <h2 className="text-2xl font-bold tracking-tight mt-4 mb-2">Page not found</h2>
      <p className="text-muted-foreground max-w-md mb-6">
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
      </p>
      <Button asChild>
        <Link href="/">Go back home</Link>
      </Button>
    </div>
  );
}