import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border select-none",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-sm",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow-sm",
        outline: "text-foreground border-border",
        // Custom operational states
        low: "bg-slate-500/10 text-slate-400 border-slate-500/20",
        medium: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        high: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        urgent: "bg-rose-500/10 text-rose-400 border-rose-500/20 glow-urgent animate-pulse-slow",
        open: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        pending: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
        resolved: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        closed: "bg-gray-500/10 text-gray-400 border-gray-500/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
