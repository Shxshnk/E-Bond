"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, User as UserIcon, ShieldAlert } from "lucide-react";
import { apiService } from "@/services/api";
import { User } from "@/types";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = apiService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const handleLogout = () => {
    apiService.logout();
    router.push("/login");
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge variant="destructive" className="capitalize text-[10px] px-2 py-0.5">Admin</Badge>;
      case "agent":
        return <Badge variant="pending" className="capitalize text-[10px] px-2 py-0.5">Agent</Badge>;
      default:
        return <Badge variant="low" className="capitalize text-[10px] px-2 py-0.5">Client</Badge>;
    }
  };

  return (
    <header className="h-16 border-b border-border/40 px-6 flex items-center justify-between bg-card/20 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center space-x-3">
        <ShieldAlert className="h-6 w-6 text-primary animate-pulse" />
        <span className="font-bold text-lg bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          E-Bonding
        </span>
      </div>

      <div className="flex items-center space-x-4">
        {user && (
          <div className="flex items-center space-x-3 border-r border-border/30 pr-4">
            <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <UserIcon className="h-4 w-4" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-sm font-semibold text-white">{user.name}</span>
              <span className="text-xs text-muted-foreground flex items-center space-x-1">
                {getRoleBadge(user.role)}
              </span>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="flex items-center space-x-1.5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 px-3 py-1.5 rounded-lg transition-all duration-200 text-sm active:scale-95 border border-transparent hover:border-red-500/20"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
}
