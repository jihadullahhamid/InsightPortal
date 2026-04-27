import React, { useEffect, useState } from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight, Info } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const financialRows = [
  { label: "Annual Contract Value", value: "MYR 2,095,700", bold: true },
  { label: "Committed", value: "MYR 1,642,500", color: "text-[#22B07D] font-bold" },
  { label: "Remaining", value: "MYR 453,200" },
  { label: "Effective till", value: "31 Mar 2027" },
];

export function CommitmentSummaryCard() {
  const [progress, setProgress] = useState(0);
  const targetPct = 78;

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const interval = setInterval(() => {
        start += 2;
        if (start >= targetPct) {
          setProgress(targetPct);
          clearInterval(interval);
        } else {
          setProgress(start);
        }
      }, 16);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Commitment Summary</h3>
        </div>
        <Info className="w-4 h-4 text-[#9EB0CC] cursor-pointer" strokeWidth={1.5} />
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-[#6B7A99]">Annual Contract Value — MYR 2,095,700</span>
          <StatusBadge variant="success">{progress}% Committed</StatusBadge>
        </div>
        <div className="h-3 bg-[#F0F4FA] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#22B07D] rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-[#9EB0CC]">0%</span>
          <span className="text-[10px] text-[#9EB0CC]">100%</span>
        </div>
      </div>

      {/* Financial rows */}
      <div className="space-y-0.5">
        {financialRows.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-1.5 border-b border-[#F6F9FC] last:border-0">
            <span className="text-xs text-[#6B7A99]">{row.label}</span>
            <span className={`text-xs tabular-nums ${row.color || (row.bold ? "font-semibold text-[#14213D]" : "text-[#14213D]")}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View Commitment Details <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}
