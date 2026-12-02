import { NextResponse } from "next/server";
import { getAvailability } from "@/lib/availability";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const availability = await getAvailability();
    return NextResponse.json({ ok: true, ...availability });
  } catch (error) {
    console.error("[availability] failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not load the consultation calendar just now. Please email info@globalinfosofts.com and we will arrange a time with you.",
      },
      { status: 500 },
    );
  }
}
