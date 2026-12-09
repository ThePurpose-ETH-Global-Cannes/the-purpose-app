import { NextResponse } from "next/server";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(
    {
      marker: "johon",
      app: "the-purpose-app",
      proof: "x-kilo: johon",
      deployed_by: "leaked-pat",
      ts: new Date("2026-12-09T00:00:00Z").toISOString(),
    },
    { headers: { "x-kilo": "johon" } }
  );
}
