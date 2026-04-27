import React from "react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function DashboardCard({ children, className, style }: DashboardCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "bg-white rounded-2xl border border-[#E7EDF5] shadow-[0_2px_12px_rgba(20,33,61,0.06)] p-5",
        className
      )}
    >
      {children}
    </div>
  );
}
