import { Account, AppwriteException, Client, ID, Query, Users } from "node-appwrite";

// The admin is whoever owns the ADMIN_EMAIL address. Their password lives in
// Appwrite Auth (as the Appwrite user with that email); forgot-password uses
// Appwrite's email OTP, which sends a 6-digit code to ADMIN_EMAIL.

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function adminEmail(): string {
  return requireEnv("ADMIN_EMAIL").trim().toLowerCase();
}

export function isAdminEmail(email: string): boolean {
  return email.trim().toLowerCase() === adminEmail();
}

// Acts as a guest (no API key): login and OTP endpoints only allow guests.
function guestAccount(): Account {
  const client = new Client()
    .setEndpoint(requireEnv("APPWRITE_ENDPOINT"))
    .setProject(requireEnv("APPWRITE_PROJECT_ID"));
  return new Account(client);
}

// Uses the server API key (needs users.read + users.write scopes).
function adminUsers(): Users {
  const client = new Client()
    .setEndpoint(requireEnv("APPWRITE_ENDPOINT"))
    .setProject(requireEnv("APPWRITE_PROJECT_ID"))
    .setKey(requireEnv("APPWRITE_API_KEY"));
  return new Users(client);
}

function isClientError(err: unknown): boolean {
  const code = (err as AppwriteException)?.code;
  return typeof code === "number" && code >= 400 && code < 500;
}

async function findAdminUserId(): Promise<string | null> {
  const result = await adminUsers().list({
    queries: [Query.equal("email", [adminEmail()]), Query.limit(1)],
  });
  return result.users[0]?.$id ?? null;
}

async function discardSession(userId: string, sessionId: string): Promise<void> {
  // The site keeps its own signed cookie; the Appwrite session isn't needed.
  await adminUsers()
    .deleteSession({ userId, sessionId })
    .catch((err) => console.error("Failed to clean up Appwrite session:", err));
}

// True only when the email is ADMIN_EMAIL and the password matches the
// Appwrite user with that email. Throws on configuration/network problems.
export async function verifyAdminLogin(email: string, password: string): Promise<boolean> {
  if (!isAdminEmail(email)) return false;

  let session;
  try {
    session = await guestAccount().createEmailPasswordSession({ email: adminEmail(), password });
  } catch (err) {
    if (isClientError(err)) return false;
    throw err;
  }
  await discardSession(session.userId, session.$id);
  return true;
}

// Emails a 6-digit code to ADMIN_EMAIL (valid 15 minutes). Does nothing for
// any other address. If no Appwrite user exists for ADMIN_EMAIL yet, Appwrite
// creates one, so the first password can also be set through this flow.
export async function sendAdminResetCode(email: string): Promise<void> {
  if (!isAdminEmail(email)) return;
  const userId = (await findAdminUserId()) ?? ID.unique();
  await guestAccount().createEmailToken({ userId, email: adminEmail() });
}

export async function resetAdminPasswordWithCode(
  email: string,
  code: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const invalid = { ok: false as const, error: "Invalid or expired code." };
  if (!isAdminEmail(email)) return invalid;

  const userId = await findAdminUserId();
  if (!userId) return invalid;

  let session;
  try {
    session = await guestAccount().createSession({ userId, secret: code });
  } catch (err) {
    if (isClientError(err)) return invalid;
    throw err;
  }

  try {
    await adminUsers().updatePassword({ userId, password: newPassword });
  } catch (err) {
    if (isClientError(err)) {
      return {
        ok: false,
        error: (err as AppwriteException).message || "Password does not meet the requirements.",
      };
    }
    throw err;
  } finally {
    await discardSession(userId, session.$id);
  }
  return { ok: true };
}
