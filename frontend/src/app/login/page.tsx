"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldAlert, Mail, Lock, AlertCircle, Server } from "lucide-react";
import { apiService } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { ApiStatusAlert } from "@/components/layout/ApiStatusAlert";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [apiOnline, setApiOnline] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    if (apiService.getToken()) {
      router.push("/dashboard");
    }
    
    // Quick health check on load
    apiService.checkHealth()
      .then(() => setApiOnline(true))
      .catch(() => setApiOnline(false));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple validations
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      await apiService.login(email, password);
      router.push("/dashboard");
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Failed to sign in. Please verify your credentials.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] overflow-hidden flex flex-col justify-between">
      {/* Background gradients for premium wow effect */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse-slow" />

      {/* Top Offline Banner */}
      {!apiOnline && <ApiStatusAlert />}

      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo Branding Header */}
          <div className="flex flex-col items-center space-y-2 mb-8 animate-float">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary glow-primary">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              E-Bonding Portal
            </h1>
            <p className="text-sm text-slate-400">
              Enterprise ticket integration & tracking
            </p>
          </div>

          {/* Login Card */}
          <Card className="border border-border/40">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Welcome Back</CardTitle>
              <CardDescription>
                Sign in to manage your support tickets and synchronizations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs flex items-start space-x-2 animate-in fade-in-50 duration-200">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-1.5 text-left">
                  <Label htmlFor="email" className="flex items-center space-x-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Address</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    error={!!error && !email}
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <Label htmlFor="password" className="flex items-center space-x-1.5">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Password</span>
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    error={!!error && !password}
                  />
                </div>

                <Button type="submit" className="w-full mt-2" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center justify-center space-x-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Authenticating...</span>
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-3">
              <div className="text-[11px] text-slate-500 border-t border-border/20 pt-4 w-full flex items-center justify-center space-x-2">
                <Server className="h-3 w-3" />
                <span>Connected via API Service Layer</span>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>

      <footer className="py-6 text-center text-xs text-slate-600">
        &copy; {new Date().getFullYear()} E-Bonding. All rights reserved.
      </footer>
    </div>
  );
}
