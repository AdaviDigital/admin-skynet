"use client";

import { useEffect, useState, useCallback } from "react";
import { apiJson } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";

type Ticket = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
};

const statuses = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

export default function SupportPage() {
  const [items, setItems] = useState<Ticket[]>([]);
  const [filter, setFilter] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback((status: string) => {
    setLoading(true);
    apiJson<Ticket[]>(`/admin/support${status ? `?status=${status}` : ""}`)
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load(filter);
  }, [filter, load]);

  async function updateStatus(ticket: Ticket, status: string) {
    await apiJson(`/admin/support/${ticket.id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    load(filter);
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Support Tickets</h1>
      <p className="mt-1 text-sm text-slate-500">Messages submitted through the contact form.</p>

      <div className="mt-6 flex gap-2">
        {["", ...statuses].map((s) => (
          <button
            key={s || "all"}
            onClick={() => setFilter(s)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              filter === s ? "bg-sky-deep text-white" : "bg-slate-100 text-slate-500"
            }`}
          >
            {s || "All"}
          </button>
        ))}
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 space-y-3">
        {loading && <p className="text-sm text-slate-400">Loading…</p>}
        {!loading && items.length === 0 && <p className="text-sm text-slate-400">No tickets found.</p>}
        {items.map((t) => (
          <div key={t.id} className="card-surface p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">{t.subject}</p>
                <p className="text-xs text-slate-400">{t.name} · {t.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={t.status} />
                <select
                  value={t.status}
                  onChange={(e) => updateStatus(t, e.target.value)}
                  className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{t.message}</p>
            <p className="mt-3 text-xs text-slate-400">
              {new Date(t.createdAt).toLocaleString("en-NG")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
