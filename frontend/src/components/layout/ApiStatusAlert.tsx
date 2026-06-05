"use client";

import { useEffect, useState } from "react";
import { RefreshCw, ServerOff } from "lucide-react";
import { apiService } from "@/services/api";

export function ApiStatusAlert() {
  const [isOffline, setIsOffline] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const checkConnection = async () => {
    setIsChecking(true);
    try {
      await apiService.checkHealth();
      setIsOffline(false);
    } catch {
      setIsOffline(true);
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkConnection();
    // Poll every 30 seconds to check if API comes online
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, [retryCount]);

  if (!isOffline) return null;

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2.5 text-amber-400 flex items-center justify-between text-xs sm:text-sm font-medium glassmorphic">
      <div className="flex items-center space-x-2">
        <ServerOff className="h-4 w-4 shrink-0 animate-pulse text-amber-500" />
        <span>
          <strong>Backend Offline:</strong> E-Bonding API is unreachable at{" "}
          <code className="bg-amber-500/15 px-1.5 py-0.5 rounded text-amber-300">
            {process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}
          </code>
          . Please start the backend service.
        </span>
      </div>
      <button
        onClick={() => setRetryCount((prev) => prev + 1)}
        disabled={isChecking}
        className="flex items-center space-x-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 hover:text-white px-2.5 py-1 rounded transition-colors duration-150 active:scale-95 disabled:opacity-50"
      >
        <RefreshCw className={`h-3 w-3 ${isChecking ? "animate-spin" : ""}`} />
        <span>{isChecking ? "Checking..." : "Retry"}</span>
      </button>
    </div>
  );
}
