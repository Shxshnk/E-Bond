"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  PlusCircle, 
  ArrowLeft, 
  AlertCircle, 
  CheckCircle2, 
  FileText
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { apiService } from "@/services/api";
import { TicketCategory, TicketPriority, SystemImpact } from "@/types";

export default function CreateTicketPage() {
  const router = useRouter();
  
  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TicketCategory>("technical");
  const [priority, setPriority] = useState<TicketPriority>("medium");
  const [systemImpact, setSystemImpact] = useState<SystemImpact>("medium");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdTicketId, setCreatedTicketId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validations
    if (!title.trim() || !description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const ticket = await apiService.createTicket({
        title,
        description,
        category,
        priority,
        systemImpact
      });
      setCreatedTicketId(ticket.id);
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Failed to create ticket. Please check if the API is active.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("technical");
    setPriority("medium");
    setSystemImpact("medium");
    setCreatedTicketId(null);
    setError(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl mx-auto animate-in fade-in duration-500 text-left">
        
        {/* Back Link */}
        <div>
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white transition-colors duration-150 active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center space-x-2">
            <PlusCircle className="h-7 w-7 text-primary" />
            <span>Create Ticket</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Submit a new incident or synchronization event to the integration network.
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm flex items-start space-x-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-semibold">Creation Error</span>
              <p className="text-xs text-slate-400">{error}</p>
            </div>
          </div>
        )}

        {/* Create Ticket Card Form */}
        <Card className="border border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Incident Details</CardTitle>
            <CardDescription>
              All fields are transmitted through the secure api client layer.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Title */}
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-400">
                  Ticket Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g. Critical sync delay on billing database stream"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={loading}
                  error={!!error && !title}
                />
              </div>

              {/* Grid selectors */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Category */}
                <div className="space-y-1.5">
                  <Label htmlFor="category" className="text-xs font-semibold text-slate-400">
                    Category
                  </Label>
                  <Select 
                    value={category} 
                    onValueChange={(val) => setCategory(val as TicketCategory)}
                    disabled={loading}
                  >
                    <SelectTrigger id="category" className="bg-background/30">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="billing">Billing</SelectItem>
                      <SelectItem value="account">Account</SelectItem>
                      <SelectItem value="feature_request">Feature Request</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Priority */}
                <div className="space-y-1.5">
                  <Label htmlFor="priority" className="text-xs font-semibold text-slate-400">
                    Priority Level
                  </Label>
                  <Select 
                    value={priority} 
                    onValueChange={(val) => setPriority(val as TicketPriority)}
                    disabled={loading}
                  >
                    <SelectTrigger id="priority" className="bg-background/30">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* System Impact */}
                <div className="space-y-1.5">
                  <Label htmlFor="impact" className="text-xs font-semibold text-slate-400">
                    System Impact
                  </Label>
                  <Select 
                    value={systemImpact} 
                    onValueChange={(val) => setSystemImpact(val as SystemImpact)}
                    disabled={loading}
                  >
                    <SelectTrigger id="impact" className="bg-background/30">
                      <SelectValue placeholder="Impact" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Impact</SelectItem>
                      <SelectItem value="medium">Medium Impact</SelectItem>
                      <SelectItem value="high">High Impact</SelectItem>
                      <SelectItem value="critical">Critical Impact</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-slate-400">
                  Detailed Description <span className="text-red-500">*</span>
                </Label>
                <textarea
                  id="description"
                  rows={6}
                  placeholder="Provide details about the issue, including steps to reproduce, error codes, and system configurations..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={loading}
                  className={`flex w-full rounded-lg border bg-background/50 px-3 py-2.5 text-sm text-white placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-none ${
                    error && !description ? "border-destructive focus-visible:ring-destructive" : "border-border hover:border-slate-700 focus:border-primary"
                  }`}
                />
              </div>

              {/* Action buttons */}
              <div className="flex justify-end space-x-3 border-t border-border/20 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  disabled={loading}
                  onClick={() => router.push("/dashboard")}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading} className="px-6">
                  {loading ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Submitting...</span>
                    </span>
                  ) : (
                    "Submit Ticket"
                  )}
                </Button>
              </div>

            </form>
          </CardContent>
        </Card>
      </div>

      {/* Success Dialog */}
      <Dialog open={!!createdTicketId} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="h-12 w-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="h-8 w-8 animate-bounce" />
              </div>
            </div>
            <DialogTitle className="text-xl font-bold text-white text-center">
              Ticket Logged Successfully
            </DialogTitle>
            <DialogDescription className="text-center mt-2">
              Your incident ticket has been successfully synchronised and logged into the enterprise registry.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-slate-950/40 border border-border/40 p-4 rounded-lg flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2 text-left">
              <FileText className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-slate-500 uppercase font-semibold">Reference ID</p>
                <p className="font-mono text-sm font-bold text-white">#{createdTicketId?.slice(0, 8)}</p>
              </div>
            </div>
          </div>
          <DialogFooter className="flex flex-col sm:flex-row gap-2 mt-6">
            <Button variant="outline" className="w-full sm:flex-1" onClick={resetForm}>
              Submit Another
            </Button>
            <Button className="w-full sm:flex-1" onClick={() => router.push("/dashboard")}>
              Go to Dashboard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </DashboardLayout>
  );
}
