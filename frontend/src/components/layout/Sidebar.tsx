"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PlusCircle, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Create Ticket",
      href: "/tickets/create",
      icon: PlusCircle,
    },
  ];

  return (
    <aside className="w-64 border-r border-border/40 min-h-[calc(100vh-4rem)] bg-card/10 backdrop-blur-md hidden md:flex flex-col p-4 justify-between">
      <div className="space-y-6">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Operations
          </h2>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 active:scale-[0.98]",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-slate-900/40 border border-transparent"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border/20 pt-4 px-3">
        <div className="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-500">
          <ClipboardList className="h-4 w-4 shrink-0" />
          <span>v1.0.0 Stable</span>
        </div>
      </div>
    </aside>
  );
}
