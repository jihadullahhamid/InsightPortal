import React, { useEffect, useState } from "react";
import { DashboardCard } from "./DashboardCard";
import { MetricItem } from "./MetricItem";
import { ArrowRight, Info } from "lucide-react";

const budgetItems = [
  { label: "Budget (Q2 2026)", value: "MYR 2,095,700", color: "#2F6BFF" },
  { label: "Spent (Q2 2026)", value: "MYR 1,642,500", color: "#22B07D" },
  { label: "Remaining Budget", value: "MYR 453,200", color: "#F59E0B", valueColor: "text-[#F59E0B]" },
];

export function BudgetHealthCard() {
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
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Semi-circle gauge math
  const radius = 70;
  const cx = 90;
  const cy = 90;
  const startAngle = -180;
  const endAngle = 0;
  const totalArc = 180;
  const filledArc = (progress / 100) * totalArc;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const describeArc = (fromDeg: number, toDeg: number) => {
    const x1 = cx + radius * Math.cos(toRad(fromDeg));
    const y1 = cy + radius * Math.sin(toRad(fromDeg));
    const x2 = cx + radius * Math.cos(toRad(toDeg));
    const y2 = cy + radius * Math.sin(toRad(toDeg));
    const largeArc = toDeg - fromDeg > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Budget Health</h3>
          <p className="text-xs text-[#9EB0CC]">Q2 2026</p>
        </div>
        <Info className="w-4 h-4 text-[#9EB0CC] cursor-pointer" strokeWidth={1.5} />
      </div>

      {/* Gauge */}
      <div className="flex justify-center mb-2">
        <div className="relative">
          <svg width="180" height="100" viewBox="0 0 180 100">
            {/* Background arc */}
            <path
              d={describeArc(-180, 0)}
              stroke="#F0F4FA"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />
            {/* Green filled arc (health zone) */}
            <path
              d={describeArc(-180, -180 + (progress / 100) * 180)}
              stroke="#22B07D"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
              style={{ transition: "stroke-dashoffset 0.05s" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
            <span className="text-3xl font-bold text-[#14213D] tabular-nums">{progress}%</span>
            <span className="text-xs text-[#6B7A99] font-medium">Budget Utilized</span>
          </div>
        </div>
      </div>

      {/* Budget Breakdown */}
      <div className="space-y-0.5">
        {budgetItems.map((item) => (
          <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#F6F9FC] last:border-0">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
              <span className="text-xs text-[#6B7A99]">{item.label}</span>
            </div>
            <span className={`text-xs font-semibold tabular-nums ${item.valueColor || "text-[#14213D]"}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View Budget Details <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}
