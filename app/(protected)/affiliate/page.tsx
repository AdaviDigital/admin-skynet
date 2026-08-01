"use client";

import { useEffect, useState } from "react";
import { apiJson } from "@/lib/api";

type AffiliateRow = {
  id: string;
  commissionRate: string;
  totalReferrals: number;
  totalEarnings: string;
  pendingPayout: string;
  user: { fullName: string; email: string; referralCode: string };
};

export default function AffiliatePage() {
  const [items, setItems] = useState<AffiliateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiJson<AffiliateRow[]>("/admin/affiliate")
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Affiliates</h1>
      <p className="mt-1 text-sm text-slate-500">Referral performance and pending commission across all affiliates.</p>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Affiliate</th>
              <th className="px-4 py-3 font-medium">Referral code</th>
              <th className="px-4 py-3 font-medium">Referrals</th>
              <th className="px-4 py-3 font-medium">Rate</th>
              <th className="px-4 py-3 font-medium">Total earnings</th>
              <th className="px-4 py-3 font-medium">Pending payout</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">Loading…</td></tr>
            )}
            {!loading && items.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No affiliates yet.</td></tr>
            )}
            {items.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3.5">
                  <p className="font-medium text-ink">{a.user.fullName}</p>
                  <p className="text-xs text-slate-400">{a.user.email}</p>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs">{a.user.referralCode}</td>
                <td className="px-4 py-3.5">{a.totalReferrals}</td>
                <td className="px-4 py-3.5">{Number(a.commissionRate)}%</td>
                <td className="px-4 py-3.5">₦{Number(a.totalEarnings).toLocaleString()}</td>
                <td className="px-4 py-3.5 font-medium text-amber-brand">
                  ₦{Number(a.pendingPayout).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
