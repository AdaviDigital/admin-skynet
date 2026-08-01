"use client";

import { useEffect, useState } from "react";
import { Users, Wallet, TrendingUp, Store, Link2, LifeBuoy, Activity } from "lucide-react";
import { apiJson } from "@/lib/api";
import StatCard from "@/components/StatCard";

type Overview = {
  totalUsers: number;
  totalResellers: number;
  totalAffiliates: number;
  totalWalletBalance: number;
  totalPurchaseVolume: number;
  totalPurchaseCount: number;
  openSupportTickets: number;
  transactionsLast24h: number;
};

function naira(n: number | string) {
  return `₦${Number(n).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

export default function OverviewPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiJson<Overview>("/admin/analytics/overview")
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Overview</h1>
      <p className="mt-1 text-sm text-slate-500">A snapshot of everything happening on SkyNet right now.</p>

      {error && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">{error}</div>
      )}

      {!data && !error && (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card-surface h-28 animate-pulse bg-slate-100" />
          ))}
        </div>
      )}

      {data && (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total users" value={data.totalUsers.toLocaleString()} icon={Users} />
          <StatCard label="Total wallet balance" value={naira(data.totalWalletBalance)} icon={Wallet} tone="emerald" />
          <StatCard label="Purchase volume" value={naira(data.totalPurchaseVolume)} icon={TrendingUp} tone="emerald" />
          <StatCard label="Successful purchases" value={data.totalPurchaseCount.toLocaleString()} icon={Activity} />
          <StatCard label="Resellers" value={data.totalResellers.toLocaleString()} icon={Store} tone="amber" />
          <StatCard label="Affiliates" value={data.totalAffiliates.toLocaleString()} icon={Link2} tone="amber" />
          <StatCard label="Open support tickets" value={data.openSupportTickets.toLocaleString()} icon={LifeBuoy} tone="amber" />
          <StatCard label="Transactions (24h)" value={data.transactionsLast24h.toLocaleString()} icon={Activity} />
        </div>
      )}
    </div>
  );
}
