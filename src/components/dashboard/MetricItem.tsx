import React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricItemProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  labelClassName?: string;
  valueClassName?: string;
  className?: string;
}

export function MetricItem({
  label,
  value,
  change,
  changeType = "neutral",
  labelClassName,
  valueClassName,
  className,
}: MetricItemProps) {
  return (
    <div className={cn("flex items-center justify-between py-1.5", className)}>
      <div className="flex items-center gap-2">
        <span className={cn("text-sm text-[#6B7A99]", labelClassName)}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={cn("text-sm font-semibold text-[#14213D] tabular-nums", valueClassName)}>
          {value}
        </span>
        {change && (
          <span
            className={cn(
              "flex items-center text-xs font-medium",
              changeType === "up" && "text-[#22B07D]",
              changeType === "down" && "text-[#E65A5A]",
              changeType === "neutral" && "text-[#6B7A99]"
            )}
          >
            {changeType === "up" && <TrendingUp className="w-3 h-3 mr-0.5" />}
            {changeType === "down" && <TrendingDown className="w-3 h-3 mr-0.5" />}
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
