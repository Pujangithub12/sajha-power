import { NextRequest, NextResponse } from "next/server";
import { resetAdminPasswordWithCode } from "@/lib/appwriteAuth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const otp = typeof body?.otp === "string" ? body.otp.trim() : "";
  const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";

  if (!email || !/^\d{6}$/.test(otp) || !newPassword) {
    return NextResponse.json(
      { error: "Email, 6-digit code, and new password are required." },
      { status: 400 }
    );
  }
  if (newPassword.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  let result: Awaited<ReturnType<typeof resetAdminPasswordWithCode>>;
  try {
    result = await resetAdminPasswordWithCode(email, otp, newPassword);
  } catch (err) {
    console.error("Failed to reset admin password:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
