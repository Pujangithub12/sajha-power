import { NextRequest, NextResponse } from "next/server";
import { completePasswordRecovery } from "@/lib/appwriteAuth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const userId = typeof body?.userId === "string" ? body.userId.trim() : "";
  const secret = typeof body?.secret === "string" ? body.secret.trim() : "";
  const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";

  if (!userId || !secret) {
    return NextResponse.json({ error: "This reset link is invalid." }, { status: 400 });
  }
  if (newPassword.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  let result: Awaited<ReturnType<typeof completePasswordRecovery>>;
  try {
    result = await completePasswordRecovery(userId, secret, newPassword);
  } catch (err) {
    console.error("Failed to reset admin password:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
