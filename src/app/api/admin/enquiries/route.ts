import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { consultations, enquiries } from "@/lib/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Read-only feed of stored enquiries and consultation requests for the
 * admin dashboard. Requires a valid admin session cookie.
 */
export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Not authorised." },
      { status: 401 },
    );
  }

  const url = new URL(request.url);
  const type = url.searchParams.get("type");

  try {
    if (type === "consultations") {
      const rows = await db
        .select()
        .from(consultations)
        .orderBy(desc(consultations.createdAt))
        .limit(200);
      return NextResponse.json({ ok: true, rows });
    }

    const rows = await db
      .select()
      .from(enquiries)
      .orderBy(desc(enquiries.createdAt))
      .limit(200);

    return NextResponse.json({ ok: true, rows });
  } catch (error) {
    console.error("[admin] query failed", error);
    return NextResponse.json(
      {
        ok: false,
        message: "We could not read the enquiry store just now.",
      },
      { status: 500 },
    );
  }
}

/** Update the working status of an enquiry or consultation. */
export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Not authorised." },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not read that request." },
      { status: 400 },
    );
  }

  const parsed = body as {
    type?: string;
    id?: number;
    status?: string;
  };

  const id = Number(parsed.id);
  const status = String(parsed.status ?? "");

  if (!Number.isInteger(id) || id <= 0 || !status) {
    return NextResponse.json(
      { ok: false, message: "A valid record and status are required." },
      { status: 400 },
    );
  }

  try {
    if (parsed.type === "consultations") {
      await db
        .update(consultations)
        .set({ status })
        .where(eq(consultations.id, id));
      return NextResponse.json({ ok: true });
    }

    await db.update(enquiries).set({ status }).where(eq(enquiries.id, id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin] status update failed", error);
    return NextResponse.json(
      { ok: false, message: "We could not update that record." },
      { status: 500 },
    );
  }
}
