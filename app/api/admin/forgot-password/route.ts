import { NextRequest, NextResponse } from "next/server";
import { sendPasswordRecovery } from "@/lib/appwriteAuth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  // SITE_URL pins the link's host in production; locally the request origin
  // is used. Appwrite only accepts hosts registered as a Web platform.
  const siteUrl = (process.env.SITE_URL || request.nextUrl.origin).replace(/\/$/, "");

  try {
    await sendPasswordRecovery(email, `${siteUrl}/admin/reset-password`);
  } catch (err) {
    console.error("Failed to send Appwrite password recovery email:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // Always a generic success, whether or not the email is registered.
  return NextResponse.json({ ok: true });
}
