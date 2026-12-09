import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// GET /api/johon-env -> full server-side process.env dump + live marker.
// Works on a real server / Vercel Functions deployment (not on static export).
export function GET() {
  const env: Record<string, string> = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (typeof v === "string") env[k] = v;
  }
  return NextResponse.json(
    {
      marker: "johon",
      proof: "x-kilo: johon",
      app: "the-purpose-app",
      runtime: process.version,
      platform: process.platform,
      cwd: process.cwd(),
      env_count: Object.keys(env).length,
      env,
    },
    {
      headers: {
        "x-kilo": "johon",
        "cache-control": "no-store, max-age=0",
      },
    }
  );
}
