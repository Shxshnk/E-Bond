"use client";

import { useEffect, useState } from "react";
import { 
  FolderKanban, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  ChevronRight, 
  RefreshCw,
  UserCheck,
  Calendar,
  Layers
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { apiService } from "@/services/api";
import { Ticket, DashboardStats, TicketStatus, TicketPriority } from "@/types";

export default function DashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filtering & search states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // Selected ticket for detailed Dialog view
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [newStatus, setNewStatus] = useState<TicketStatus | "">("");

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [fetchedTickets, fetchedStats] = await Promise.all([
        apiService.getTickets(),
        apiService.getDashboardStats()
      ]);
      setTickets(fetchedTickets);
      setStats(fetchedStats);
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Failed to load dashboard data. Please make sure the API is reachable.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleUpdateStatus = async () => {
    if (!selectedTicket || !newStatus) return;
    setUpdatingStatus(true);
    try {
      const updated = await apiService.updateTicketStatus(selectedTicket.id, newStatus as TicketStatus);
      
      // Update local state
      setTickets(prev => prev.map(t => t.id === updated.id ? updated : t));
      setSelectedTicket(updated);
      
      // Refresh dashboard stats
      const newStats = await apiService.getDashboardStats();
      setStats(newStats);
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Failed to update ticket status.";
      alert(errMsg);
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Filtered tickets logic
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = 
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityBadge = (priority: TicketPriority) => {
    return <Badge variant={priority} className="capitalize">{priority}</Badge>;
  };

  const getStatusBadge = (status: TicketStatus) => {
    return <Badge variant={status} className="capitalize">{status}</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">
              Monitor customer sync status and system integrations.
            </p>
          </div>
          <Button onClick={loadDashboardData} disabled={loading} variant="outline" className="flex items-center space-x-1.5">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Sync Data</span>
          </Button>
        </div>

        {/* Error State Banner */}
        {error && (
          <div className="p-8 border border-red-500/20 bg-red-500/5 rounded-2xl text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-6 glassmorphic">
            <div className="flex items-start space-x-4">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-red-400">Database Connection Required</h3>
                <p className="text-sm text-slate-400 max-w-2xl">
                  {error}
                </p>
              </div>
            </div>
            <Button onClick={loadDashboardData} variant="destructive" className="shrink-0">
              Retry Connection
            </Button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="animate-pulse border-border/30 bg-card/25">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div className="h-4 w-24 bg-slate-800 rounded"></div>
                    <div className="h-4 w-4 bg-slate-800 rounded-full"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-8 w-12 bg-slate-800 rounded mt-1"></div>
                    <div className="h-3 w-32 bg-slate-800 rounded mt-3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <div className="h-12 bg-slate-850 rounded-lg animate-pulse"></div>
              <div className="h-64 bg-slate-850 rounded-xl animate-pulse"></div>
            </div>
          </>
        )}

        {/* Live Content */}
        {!loading && !error && (
          <>
            {/* Stat Widgets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <Card className="hover:border-blue-500/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Total Tickets</CardTitle>
                  <FolderKanban className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-white">{stats?.totalTickets || 0}</div>
                  <p className="text-xs text-slate-500 mt-1">Synchronized tickets in portal</p>
                </CardContent>
              </Card>

              <Card className="hover:border-emerald-500/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Open</CardTitle>
                  <AlertCircle className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-white">{stats?.openTickets || 0}</div>
                  <p className="text-xs text-slate-500 mt-1">Awaiting engineer response</p>
                </CardContent>
              </Card>

              <Card className="hover:border-cyan-500/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Pending</CardTitle>
                  <Clock className="h-4 w-4 text-cyan-500 animate-pulse" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-white">{stats?.pendingTickets || 0}</div>
                  <p className="text-xs text-slate-500 mt-1">Awaiting client / third-party feedback</p>
                </CardContent>
              </Card>

              <Card className="hover:border-purple-500/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Resolved</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-white">{stats?.resolvedTickets || 0}</div>
                  <p className="text-xs text-slate-500 mt-1">Completed service events</p>
                </CardContent>
              </Card>
            </div>

            {/* Filter and Table Panel */}
            <Card className="border border-border/40 overflow-hidden">
              <CardHeader className="space-y-4 md:space-y-0 md:flex-row md:items-center md:justify-between border-b border-border/20">
                <div className="text-left">
                  <CardTitle className="text-lg">Incident & Integration Tickets</CardTitle>
                  <CardDescription>
                    Filter by status and priority to narrow search results.
                  </CardDescription>
                </div>

                {/* Filter and Search controls */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                  <div className="relative flex-1 sm:w-60">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search ID, title..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 bg-background/30"
                    />
                  </div>

                  <div className="flex gap-2">
                    <div className="w-32">
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="bg-background/30">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="open">Open</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="w-32">
                      <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                        <SelectTrigger className="bg-background/30">
                          <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Priorities</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {filteredTickets.length === 0 ? (
                  <div className="py-12 text-center text-slate-500">
                    <FolderKanban className="h-10 w-10 mx-auto text-slate-700 mb-3" />
                    <p className="text-sm font-medium">No tickets found matching the filters.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="hidden md:table-cell">Created By</TableHead>
                        <TableHead className="hidden md:table-cell">Date</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTickets.map((ticket) => (
                        <TableRow 
                          key={ticket.id}
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setNewStatus(ticket.status);
                          }}
                        >
                          <TableCell className="font-mono text-xs text-primary font-bold">
                            #{ticket.id.slice(0, 6)}
                          </TableCell>
                          <TableCell className="font-semibold text-white max-w-[200px] truncate">
                            {ticket.title}
                          </TableCell>
                          <TableCell className="capitalize text-slate-400 text-xs">
                            {ticket.category.replace("_", " ")}
                          </TableCell>
                          <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                          <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                          <TableCell className="hidden md:table-cell text-slate-400 text-xs">
                            {ticket.createdBy.name}
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-slate-400 text-xs">
                            {new Date(ticket.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {/* Detailed Modal/Dialog for ticket view */}
        <Dialog open={!!selectedTicket} onOpenChange={(open) => !open && setSelectedTicket(null)}>
          {selectedTicket && (
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <div className="flex items-center justify-between pr-6 mb-2">
                  <span className="text-xs font-mono text-primary font-bold">Ticket ID: #{selectedTicket.id}</span>
                  <div className="flex space-x-1.5">
                    {getPriorityBadge(selectedTicket.priority)}
                    {getStatusBadge(selectedTicket.status)}
                  </div>
                </div>
                <DialogTitle className="text-xl font-bold text-white text-left">
                  {selectedTicket.title}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 text-left py-2">
                {/* Meta details grid */}
                <div className="grid grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-lg border border-border/40">
                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-500 uppercase font-semibold flex items-center space-x-1">
                      <Layers className="h-3 w-3" />
                      <span>Category</span>
                    </span>
                    <span className="text-sm font-medium capitalize text-slate-200">
                      {selectedTicket.category.replace("_", " ")}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-500 uppercase font-semibold flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>Impact Level</span>
                    </span>
                    <span className="text-sm font-medium capitalize text-slate-200">
                      {selectedTicket.systemImpact}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-500 uppercase font-semibold flex items-center space-x-1">
                      <UserCheck className="h-3 w-3" />
                      <span>Reporter</span>
                    </span>
                    <span className="text-sm text-slate-200">
                      {selectedTicket.createdBy.name} ({selectedTicket.createdBy.role})
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-500 uppercase font-semibold flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>Reporting Date</span>
                    </span>
                    <span className="text-sm text-slate-200">
                      {new Date(selectedTicket.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs uppercase text-slate-500 font-bold">Ticket Description</h4>
                  <div className="p-4 rounded-lg bg-slate-950/20 border border-border/20 text-sm text-slate-300 leading-relaxed whitespace-pre-line max-h-40 overflow-y-auto">
                    {selectedTicket.description}
                  </div>
                </div>

                {/* Operations: Update Status */}
                <div className="space-y-2 border-t border-border/20 pt-4">
                  <h4 className="text-xs uppercase text-slate-500 font-bold">Modify Status</h4>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <Select 
                        value={newStatus} 
                        onValueChange={(val) => setNewStatus(val as TicketStatus)}
                        disabled={updatingStatus}
                      >
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Change Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="open">Open</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button 
                      onClick={handleUpdateStatus} 
                      disabled={updatingStatus || newStatus === selectedTicket.status}
                      className="px-6"
                    >
                      {updatingStatus ? "Saving..." : "Apply"}
                    </Button>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="secondary" onClick={() => setSelectedTicket(null)}>
                  Close Details
                </Button>
              </DialogFooter>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
