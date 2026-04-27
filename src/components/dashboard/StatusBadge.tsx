import React from "react";
import { cn } from "@/lib/utils";

type StatusVariant = "success" | "warning" | "danger" | "info" | "default";

interface StatusBadgeProps {
  variant?: StatusVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<StatusVariant, string> = {
  success: "bg-[#E6F9F2] text-[#22B07D]",
  warning: "bg-[#FFF8E6] text-[#F59E0B]",
  danger: "bg-[#FEF0F0] text-[#E65A5A]",
  info: "bg-[#EAF1FF] text-[#2F6BFF]",
  default: "bg-[#F1F4F9] text-[#6B7A99]",
};

export function StatusBadge({ variant = "default", children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
