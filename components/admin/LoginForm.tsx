"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, KeyRound, ArrowLeft } from "lucide-react";

type Mode = "login" | "forgot-request" | "forgot-sent";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all";
const buttonClass =
  "w-full py-3 bg-gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 transition-all disabled:opacity-60";

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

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
      setMode("forgot-sent");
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
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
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
                placeholder="Email"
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
              Enter your admin email and we&apos;ll send you a link to reset your password.
            </p>
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <input
                type="email"
                required
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className={inputClass}
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? "Sending..." : "Send Reset Link"}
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

        {mode === "forgot-sent" && (
          <>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Check your email</h1>
            <p className="text-sm text-slate-500 mb-6">
              If {email || "that email"} belongs to an admin account, we&apos;ve sent a link to reset
              the password. The link expires in 1 hour.
            </p>
            <button
              type="button"
              onClick={() => goToMode("login")}
              className="w-full flex items-center justify-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Back to login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
