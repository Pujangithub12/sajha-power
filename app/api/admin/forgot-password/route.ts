import { NextRequest, NextResponse } from "next/server";
import { sendAdminResetCode } from "@/lib/appwriteAuth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  try {
    await sendAdminResetCode(email);
  } catch (err) {
    console.error("Failed to send admin reset code:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // Always a generic success, whether or not the email is the admin email.
  return NextResponse.json({ ok: true });
}
