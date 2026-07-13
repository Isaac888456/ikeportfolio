import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/mongodb";
import { PageView } from "@/models/PageView";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Records an anonymous page view. Ignores admin/api paths. */
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      path?: string;
      referrer?: string;
    };

    const path = (body.path ?? "").slice(0, 512);
    if (!path || !path.startsWith("/")) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    // Never track the dashboard or internal routes.
    if (path.startsWith("/admin") || path.startsWith("/api")) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    // Reduce referrer to a bare hostname (no query strings / paths).
    let referrer = "";
    if (body.referrer) {
      try {
        referrer = new URL(body.referrer).hostname;
      } catch {
        referrer = "";
      }
    }

    const day = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)

    await connectToDatabase();
    await PageView.create({ path, day, referrer });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("track failed:", error);
    // Analytics must never break the page; fail quietly.
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
