export type UserRole = "admin" | "agent" | "customer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export type TicketPriority = "low" | "medium" | "high" | "urgent";
export type TicketStatus = "open" | "pending" | "resolved" | "closed";
export type TicketCategory = "billing" | "technical" | "account" | "feature_request";
export type SystemImpact = "low" | "medium" | "high" | "critical";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  systemImpact: SystemImpact;
  createdBy: User;
  assignedTo: User | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  pendingTickets: number;
  resolvedTickets: number;
  priorityDistribution: {
    low: number;
    medium: number;
    high: number;
    urgent: number;
  };
}

export interface CreateTicketRequest {
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  systemImpact: SystemImpact;
}

export interface UpdateTicketStatusRequest {
  status: TicketStatus;
}
