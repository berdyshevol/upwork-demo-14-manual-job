import { NextRequest, NextResponse } from "next/server";
import { setSessionEmail } from "@/lib/session";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const email = (url.searchParams.get("email") ?? "").trim().toLowerCase();
  const next = url.searchParams.get("next") ?? "";
  if (!email || !email.includes("@")) {
    return NextResponse.redirect(new URL("/login?error=invalid", url));
  }
  await setSessionEmail(email);
  const dest = next && next.startsWith("/") ? next : "/dashboard";
  return NextResponse.redirect(new URL(dest, url));
}
