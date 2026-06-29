import { NextResponse } from 'next/server';

// Static, dependency-free liveness/readiness probe for k8s.
// Intentionally does NOT touch Postgres or SMTP — a DB/SMTP blip must not
// crash-loop the pod. Use this for probes, not the form/DB routes.
export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json({ status: 'ok' });
}
