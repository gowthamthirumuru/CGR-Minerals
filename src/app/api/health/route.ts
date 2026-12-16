import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "cgr-minerals-web",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
