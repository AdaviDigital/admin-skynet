"use client";

import { useEffect, useState, useCallback, FormEvent } from "react";
import { Tags, Plus } from "lucide-react";
import { apiJson } from "@/lib/api";

type PricingRow = {
  id: string;
  serviceSlug: string;
  providerName: string;
  retailPrice: string;
  resellerPrice: string;
  isActive: boolean;
};

export default function PricingPage() {
  const [items, setItems] = useState<PricingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    apiJson<PricingRow[]>("/admin/pricing")
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      await apiJson("/admin/pricing", {
        method: "PUT",
        body: JSON.stringify({
          serviceSlug: form.get("serviceSlug"),
          providerName: form.get("providerName"),
          retailPrice: Number(form.get("retailPrice")),
          resellerPrice: Number(form.get("resellerPrice")),
        }),
      });
      (e.target as HTMLFormElement).reset();
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save pricing.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Service Pricing</h1>
      <p className="mt-1 text-sm text-slate-500">
        Retail and reseller rates by service and provider. Saving an existing service + provider
        pair updates it in place.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 grid gap-4 p-5 sm:grid-cols-5">
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-slate-500">Service slug</label>
          <input name="serviceSlug" required placeholder="data" className="input-field mt-1" />
        </div>
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-slate-500">Provider</label>
          <input name="providerName" required placeholder="MTN" className="input-field mt-1" />
        </div>
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-slate-500">Retail price (₦)</label>
          <input name="retailPrice" type="number" min="0" step="0.01" required className="input-field mt-1" />
        </div>
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-slate-500">Reseller price (₦)</label>
          <input name="resellerPrice" type="number" min="0" step="0.01" required className="input-field mt-1" />
        </div>
        <div className="flex items-end sm:col-span-1">
          <button type="submit" disabled={saving} className="btn-primary w-full">
            <Plus className="h-4 w-4" /> {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Service</th>
              <th className="px-4 py-3 font-medium">Provider</th>
              <th className="px-4 py-3 font-medium">Retail</th>
              <th className="px-4 py-3 font-medium">Reseller</th>
              <th className="px-4 py-3 font-medium">Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">Loading…</td>
              </tr>
            )}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  <Tags className="mx-auto mb-2 h-5 w-5 text-slate-300" /> No pricing rows yet — add one above.
                </td>
              </tr>
            )}
            {items.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3.5 font-medium text-ink">{p.serviceSlug}</td>
                <td className="px-4 py-3.5">{p.providerName}</td>
                <td className="px-4 py-3.5">₦{Number(p.retailPrice).toLocaleString()}</td>
                <td className="px-4 py-3.5">₦{Number(p.resellerPrice).toLocaleString()}</td>
                <td className="px-4 py-3.5">{p.isActive ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
