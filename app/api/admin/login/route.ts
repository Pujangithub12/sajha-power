import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, createSessionToken } from "@/lib/adminAuth";
import { verifyAdminLogin } from "@/lib/appwriteAuth";

export async function POST(request: NextRequest) {
  let email: string;
  let password: string;
  try {
    const body = await request.json();
    email = typeof body?.email === "string" ? body.email : "";
    password = typeof body?.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  let valid = false;
  try {
    valid = Boolean(email && password) && (await verifyAdminLogin(email, password));
  } catch (err) {
    console.error("Appwrite admin login failed:", err);
    return NextResponse.json({ error: "Sign-in is unavailable. Please try again." }, { status: 500 });
  }

  if (!valid) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  const { token, maxAge } = createSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge,
  });
  return response;
}
