"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Tags,
  Store,
  Link2,
  LifeBuoy,
  ScrollText,
  LogOut,
  Radio,
} from "lucide-react";
import { clearSession, getUser } from "@/lib/auth";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/users", label: "Users", icon: Users },
  { href: "/pricing", label: "Service Pricing", icon: Tags },
  { href: "/reseller", label: "Resellers", icon: Store },
  { href: "/affiliate", label: "Affiliates", icon: Link2 },
  { href: "/support", label: "Support Tickets", icon: LifeBuoy },
  { href: "/audit-logs", label: "Audit Logs", icon: ScrollText },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = getUser();

  function handleLogout() {
    clearSession();
    router.push("/login");
  }

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-deep text-white">
          <Radio className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-ink leading-tight">SkyNet</p>
          <p className="text-xs text-slate-400 leading-tight">Admin Console</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-sky-deep/10 text-sky-deep" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <p className="truncate text-sm font-medium text-ink">{user?.fullName ?? "Admin"}</p>
        <p className="truncate text-xs text-slate-400">{user?.email}</p>
        <button
          onClick={handleLogout}
          className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </aside>
  );
}
