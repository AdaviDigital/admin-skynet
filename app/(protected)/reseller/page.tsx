"use client";

import { useEffect, useState, useCallback } from "react";
import { CheckCircle2 } from "lucide-react";
import { apiJson } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";

type ResellerRow = {
  id: string;
  userId: string;
  businessName: string;
  approved: boolean;
  wholesaleDiscount: string;
  createdAt: string;
  user: { fullName: string; email: string; phone: string };
};

export default function ResellerPage() {
  const [items, setItems] = useState<ResellerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    apiJson<ResellerRow[]>("/admin/reseller")
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function approve(row: ResellerRow) {
    await apiJson(`/admin/reseller/${row.userId}/approve`, { method: "POST" });
    load();
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Resellers</h1>
      <p className="mt-1 text-sm text-slate-500">Review applications and approve wholesale access.</p>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Business</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Discount</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">Loading…</td></tr>
            )}
            {!loading && items.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No reseller applications yet.</td></tr>
            )}
            {items.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3.5 font-medium text-ink">{r.businessName}</td>
                <td className="px-4 py-3.5 text-slate-500">
                  {r.user.fullName} · {r.user.email}
                </td>
                <td className="px-4 py-3.5">{Number(r.wholesaleDiscount)}%</td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={r.approved ? "APPROVED" : "PENDING"} />
                </td>
                <td className="px-4 py-3.5 text-right">
                  {!r.approved && (
                    <button
                      onClick={() => approve(r)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-brand/10 px-3 py-1.5 text-xs font-semibold text-emerald-brand"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
