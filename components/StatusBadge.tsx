const toneMap: Record<string, string> = {
  ACTIVE: "bg-emerald-brand/10 text-emerald-brand",
  OPEN: "bg-amber-brand/10 text-amber-brand",
  IN_PROGRESS: "bg-sky-deep/10 text-sky-deep",
  RESOLVED: "bg-emerald-brand/10 text-emerald-brand",
  CLOSED: "bg-slate-100 text-slate-500",
  SUSPENDED: "bg-red-50 text-red-600",
  APPROVED: "bg-emerald-brand/10 text-emerald-brand",
  PENDING: "bg-amber-brand/10 text-amber-brand",
};

export default function StatusBadge({ status }: { status: string }) {
  return <span className={`badge ${toneMap[status] || "bg-slate-100 text-slate-500"}`}>{status}</span>;
}
