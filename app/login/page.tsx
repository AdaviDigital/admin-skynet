"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Radio, ShieldAlert } from "lucide-react";
import { apiJson } from "@/lib/api";
import { saveSession } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      const data = await apiJson<{ accessToken: string; user: { id: string; fullName: string; email: string; role: string } }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier: form.get("identifier"),
          password: form.get("password"),
        }),
      });

      if (!["ADMIN", "STAFF"].includes(data.user.role)) {
        setError("This account doesn't have admin console access.");
        setLoading(false);
        return;
      }

      saveSession(data.accessToken, data.user);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-deep text-white">
          <Radio className="h-5 w-5" />
        </span>
        <h1 className="mt-4 font-display text-xl font-bold text-ink">SkyNet Admin Console</h1>
        <p className="mt-1 text-sm text-slate-500">Sign in with your staff or admin account.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-ink">Email or phone</label>
            <input name="identifier" required className="input-field mt-1.5" placeholder="admin@skynetng.com" />
          </div>
          <div>
            <label className="text-sm font-medium text-ink">Password</label>
            <input name="password" type="password" required className="input-field mt-1.5" placeholder="••••••••" />
          </div>
          {error && (
            <p className="flex items-start gap-2 text-sm text-red-600">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </p>
          )}
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
