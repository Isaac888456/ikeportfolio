import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Lightweight liveness probe for Render's health checks.
 * Intentionally does NOT touch the database, so a transient DB blip
 * doesn't cause the platform to cycle an otherwise-healthy instance.
 */
export function GET() {
  return NextResponse.json({ status: "ok", time: new Date().toISOString() });
}
