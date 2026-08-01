"use client";

import { useEffect, useState, useCallback } from "react";
import { Search, Ban, CheckCircle2 } from "lucide-react";
import { apiJson } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";

type UserRow = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  kycTier: string;
  isSuspended: boolean;
  createdAt: string;
  wallet: { balance: string } | null;
};

const roles = ["USER", "RESELLER", "AFFILIATE", "ADMIN", "STAFF"];

export default function UsersPage() {
  const [items, setItems] = useState<UserRow[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback((q: string) => {
    setLoading(true);
    apiJson<{ items: UserRow[] }>(`/admin/users${q ? `?query=${encodeURIComponent(q)}` : ""}`)
      .then((data) => setItems(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load("");
  }, [load]);

  async function toggleSuspend(user: UserRow) {
    await apiJson(`/admin/users/${user.id}/suspend`, {
      method: "PATCH",
      body: JSON.stringify({ isSuspended: !user.isSuspended }),
    });
    load(query);
  }

  async function changeRole(user: UserRow, role: string) {
    await apiJson(`/admin/users/${user.id}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    });
    load(query);
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Users</h1>
      <p className="mt-1 text-sm text-slate-500">Search, suspend, and manage roles across every account.</p>

      <div className="mt-6 flex items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load(query)}
            placeholder="Search name, email or phone…"
            className="input-field pl-9"
          />
        </div>
        <button onClick={() => load(query)} className="btn-secondary">Search</button>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Wallet</th>
              <th className="px-4 py-3 font-medium">KYC</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">Loading…</td>
              </tr>
            )}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">No users found.</td>
              </tr>
            )}
            {items.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3.5">
                  <p className="font-medium text-ink">{u.fullName}</p>
                  <p className="text-xs text-slate-400">{u.email} · {u.phone}</p>
                </td>
                <td className="px-4 py-3.5">
                  <select
                    value={u.role}
                    onChange={(e) => changeRole(u, e.target.value)}
                    className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
                  >
                    {roles.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3.5 font-medium text-ink">
                  ₦{Number(u.wallet?.balance ?? 0).toLocaleString()}
                </td>
                <td className="px-4 py-3.5 text-slate-500">{u.kycTier}</td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={u.isSuspended ? "SUSPENDED" : "ACTIVE"} />
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    onClick={() => toggleSuspend(u)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      u.isSuspended
                        ? "bg-emerald-brand/10 text-emerald-brand"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {u.isSuspended ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Ban className="h-3.5 w-3.5" />}
                    {u.isSuspended ? "Unsuspend" : "Suspend"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
