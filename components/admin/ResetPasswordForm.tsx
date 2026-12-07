"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, ArrowLeft, CheckCircle2 } from "lucide-react";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all";
const buttonClass =
  "w-full py-3 bg-gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 transition-all disabled:opacity-60";

export default function ResetPasswordForm({ userId, secret }: { userId: string; secret: string }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const validLink = Boolean(userId && secret);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, secret, newPassword }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
        <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-6">
          {done ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          ) : (
            <KeyRound className="w-6 h-6 text-primary-600" />
          )}
        </div>

        {done ? (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Password updated</h1>
            <p className="text-sm text-slate-500 mb-6">You can now sign in with your new password.</p>
            <Link href="/admin/disclosure" className={`${buttonClass} block text-center`}>
              Go to sign in
            </Link>
          </>
        ) : !validLink ? (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Invalid reset link</h1>
            <p className="text-sm text-slate-500 mb-6">
              This link is missing information. Request a new one from the sign-in page.
            </p>
            <Link
              href="/admin/disclosure"
              className="flex items-center justify-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Back to sign in
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Choose a new password</h1>
            <p className="text-sm text-slate-500 mb-6">Enter a new password for your admin account.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="password"
                required
                minLength={8}
                autoFocus
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (min. 8 characters)"
                className={inputClass}
              />
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className={inputClass}
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Saving..." : "Reset Password"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
