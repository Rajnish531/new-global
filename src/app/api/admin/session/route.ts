import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  adminCookie,
  adminConfigured,
  safeEqual,
  sessionToken,
} from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "The admin dashboard is not configured on this deployment. Set ADMIN_PASSWORD in the environment to enable it.",
      },
      { status: 503 },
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

  const password =
    typeof body === "object" && body !== null && "password" in body
      ? String((body as { password?: unknown }).password ?? "")
      : "";

  if (!password || !safeEqual(password, process.env.ADMIN_PASSWORD ?? "")) {
    return NextResponse.json(
      { ok: false, message: "That password is not correct." },
      { status: 401 },
    );
  }

  const store = await cookies();
  store.set(adminCookie.name, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: adminCookie.maxAge,
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const store = await cookies();
  store.delete(adminCookie.name);
  return NextResponse.json({ ok: true });
}
