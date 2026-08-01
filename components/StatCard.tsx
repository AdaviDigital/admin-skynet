import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone = "sky",
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "sky" | "emerald" | "amber";
}) {
  const toneClasses = {
    sky: "bg-sky-deep/10 text-sky-deep",
    emerald: "bg-emerald-brand/10 text-emerald-brand",
    amber: "bg-amber-brand/10 text-amber-brand",
  }[tone];

  return (
    <div className="card-surface p-5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClasses}`}>
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-4 font-display text-2xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}
