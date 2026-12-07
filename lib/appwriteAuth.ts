import { Account, AppwriteException, Client, Users } from "node-appwrite";

// Admin sign-in is handled by Appwrite Auth. An Appwrite user counts as an
// admin only if it carries the "admin" label (set in the Appwrite console
// under Auth → user → Labels), so other users in the project can't sign in here.
export const ADMIN_LABEL = "admin";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// Acts as a guest (no API key): needed for login and password recovery,
// which Appwrite only allows for unauthenticated callers.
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

function isAuthFailure(err: unknown): boolean {
  const code = (err as AppwriteException)?.code;
  return code === 400 || code === 401 || code === 404;
}

// Returns true only for valid credentials of a user labelled "admin".
// Throws on configuration/network problems so they surface as real errors.
export async function verifyAdminLogin(email: string, password: string): Promise<boolean> {
  let session;
  try {
    session = await guestAccount().createEmailPasswordSession({ email, password });
  } catch (err) {
    if (isAuthFailure(err)) return false;
    throw err;
  }

  const users = adminUsers();
  try {
    const user = await users.get({ userId: session.userId });
    return user.status && user.labels.includes(ADMIN_LABEL);
  } finally {
    // The site keeps its own signed cookie; the Appwrite session isn't needed.
    await users
      .deleteSession({ userId: session.userId, sessionId: session.$id })
      .catch((err) => console.error("Failed to clean up Appwrite session:", err));
  }
}

// Sends Appwrite's password-recovery email. The link points at `resetUrl`
// with ?userId=...&secret=... appended. Unknown emails are ignored silently.
export async function sendPasswordRecovery(email: string, resetUrl: string): Promise<void> {
  try {
    await guestAccount().createRecovery({ email, url: resetUrl });
  } catch (err) {
    if ((err as AppwriteException)?.code === 404) return;
    throw err;
  }
}

export async function completePasswordRecovery(
  userId: string,
  secret: string,
  password: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await guestAccount().updateRecovery({ userId, secret, password });
    return { ok: true };
  } catch (err) {
    if (err instanceof AppwriteException && err.code >= 400 && err.code < 500) {
      return { ok: false, error: err.message || "Reset link is invalid or has expired." };
    }
    throw err;
  }
}
