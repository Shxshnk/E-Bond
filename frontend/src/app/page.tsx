"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiService } from "@/services/api";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = apiService.getToken();
    if (token) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
      <div className="h-10 w-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-slate-400 text-sm font-medium">Redirecting to portal...</p>
    </div>
  );
}
