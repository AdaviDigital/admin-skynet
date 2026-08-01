"use client";

import { useEffect, useState } from "react";
import { ShieldAlert, ScrollText } from "lucide-react";
import { apiJson } from "@/lib/api";

type AuditLog = {
  id: string;
  action: string;
  entityType: string | null;
  entityId: string | null;
  ipAddress: string | null;
  createdAt: string;
  user: { fullName: string; email: string } | null;
};

type Response =
  | { restricted: true; message: string }
  | { restricted: false; items: AuditLog[]; total: number };

export default function AuditLogsPage() {
  const [data, setData] = useState<Response | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiJson<Response>("/admin/audit-logs")
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Audit Logs</h1>
      <p className="mt-1 text-sm text-slate-500">A record of every sensitive action taken on the platform.</p>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {data?.restricted && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{data.message}</p>
        </div>
      )}

      {data && !data.restricted && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">Action</th>
                <th className="px-4 py-3 font-medium">Actor</th>
                <th className="px-4 py-3 font-medium">Entity</th>
                <th className="px-4 py-3 font-medium">IP</th>
                <th className="px-4 py-3 font-medium">When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    <ScrollText className="mx-auto mb-2 h-5 w-5 text-slate-300" /> No audit events yet.
                  </td>
                </tr>
              )}
              {data.items.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3.5 font-mono text-xs text-ink">{log.action}</td>
                  <td className="px-4 py-3.5 text-slate-500">{log.user?.email ?? "System"}</td>
                  <td className="px-4 py-3.5 text-slate-500">
                    {log.entityType ? `${log.entityType}${log.entityId ? ` · ${log.entityId.slice(0, 8)}` : ""}` : "—"}
                  </td>
                  <td className="px-4 py-3.5 text-slate-400">{log.ipAddress ?? "—"}</td>
                  <td className="px-4 py-3.5 text-slate-400">{new Date(log.createdAt).toLocaleString("en-NG")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
