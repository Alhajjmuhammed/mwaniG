"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Bell, ListChecks, BarChart2, Sparkles } from "lucide-react";

const tabs = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/actions", label: "Actions", icon: ListChecks },
  { href: "/ai", label: "AI", icon: Sparkles },
  { href: "/reports", label: "Reports", icon: BarChart2 },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="shrink-0 px-3 pt-2 nav-safe-area bg-foam/80">
      <div className="flex items-center justify-between gap-1 rounded-2xl bg-seagrass px-1.5 py-1.5 shadow-[0_-2px_8px_rgba(11,61,61,0.08),0_4px_24px_rgba(11,61,61,0.35)]">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-2 transition-colors ${
                active
                  ? "bg-tide text-seagrass"
                  : "text-foam/55 hover:text-foam active:text-foam"
              }`}
            >
              <Icon size={19} strokeWidth={active ? 2.5 : 1.8} />
              <span className="text-[0.58rem] font-medium font-body tracking-wide leading-none">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
