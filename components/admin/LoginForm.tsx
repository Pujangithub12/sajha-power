"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, KeyRound, ArrowLeft } from "lucide-react";

type Mode = "login" | "forgot-request" | "forgot-reset";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all";
const buttonClass =
  "w-full py-3 bg-gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 transition-all disabled:opacity-60";

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Lock page scroll while the login screen is shown.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Login failed.");
        return;
      }
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setNotice("If that is the admin email, a 6-digit code has been sent to it.");
      setMode("forgot-reset");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setPassword("");
      setNotice("Password updated. Please sign in with your new password.");
      setMode("login");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const goToMode = (next: Mode) => {
    setError("");
    setNotice("");
    setMode(next);
  };

  return (
    // Pinned below the sticky navbar (h-18) so the form stays centred and the
    // page behind it doesn't scroll; scrolls internally only on very short screens.
    <div className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-linear-to-br from-primary-50 via-white to-primary-100">
      <div className="min-h-full flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-100 shadow-lg p-8">
        <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-6">
          {mode === "login" ? (
            <Lock className="w-6 h-6 text-primary-600" />
          ) : (
            <KeyRound className="w-6 h-6 text-primary-600" />
          )}
        </div>

        {mode === "login" && (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Admin Login</h1>
            <p className="text-sm text-slate-500 mb-6">
              Enter the admin email and password to manage disclosure documents.
            </p>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="email"
                required
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin email"
                className={inputClass}
              />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={inputClass}
              />
              {notice && <p className="text-sm text-emerald-600">{notice}</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Signing in..." : "Sign In"}
              </button>
              <button
                type="button"
                onClick={() => goToMode("forgot-request")}
                className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Forgot password?
              </button>
            </form>
          </>
        )}

        {mode === "forgot-request" && (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Reset Password</h1>
            <p className="text-sm text-slate-500 mb-6">
              Enter the admin email and we&apos;ll send a 6-digit code to it to reset your password.
            </p>
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <input
                type="email"
                required
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin email"
                className={inputClass}
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Sending..." : "Send Reset Code"}
              </button>
              <button
                type="button"
                onClick={() => goToMode("login")}
                className="w-full flex items-center justify-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> Back to login
              </button>
            </form>
          </>
        )}

        {mode === "forgot-reset" && (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Enter Code</h1>
            <p className="text-sm text-slate-500 mb-6">
              Enter the 6-digit code sent to {email || "the admin email"} and choose a new password.
              The code expires in 15 minutes.
            </p>
            <form onSubmit={handleResetPassword} className="space-y-4">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                autoFocus
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="6-digit code"
                className={`${inputClass} tracking-[0.5em] text-center font-semibold`}
              />
              <input
                type="password"
                required
                minLength={8}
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
              {notice && <p className="text-sm text-emerald-600">{notice}</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Resetting..." : "Reset Password"}
              </button>
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={() => goToMode("forgot-request")}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Resend code
                </button>
                <button
                  type="button"
                  onClick={() => goToMode("login")}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-slate-700 font-medium"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to login
                </button>
              </div>
            </form>
          </>
        )}
      </div>
      </div>
    </div>
  );
}
