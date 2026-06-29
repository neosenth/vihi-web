import { NextResponse } from "next/server";

/**
 * Adds `X-Robots-Tag: noindex, nofollow` on non-production environments so a
 * deployment like dev.vihi.now is never indexed by search engines.
 *
 * Gated by the runtime `SITE_NOINDEX` env var (read per-request, NOT a
 * build-time NEXT_PUBLIC_* value) so the SAME image serves production
 * (indexable) and dev (noindex) — the dev Deployment sets SITE_NOINDEX=true.
 * The header overrides the static `robots: { index: true }` metadata because
 * crawlers honor the most restrictive directive.
 */
export function middleware() {
  const res = NextResponse.next();
  if (process.env.SITE_NOINDEX === "true") {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

export const config = {
  // Apply to all routes except Next internals and common static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
